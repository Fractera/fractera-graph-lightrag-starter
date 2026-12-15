// The work of the door /api/graph-element (node step 978): what the graph keeps of ONE element, and its removal when the core deletes
// that element. Roma, 2026-12-15: «Почини удаление, чтобы чистило хранилища» — after «Рома 2» (dqtfc) was deleted, its spaces stayed.
//
// GET    ?element=<id> → { ok, element, held:    { count, bytes } } — nothing changed
// DELETE ?element=<id> → { ok, element, removed: { count, bytes } } — an element with nothing → the same 200 with zeros
// `count` — the element's space folders, `bytes` — the size of every file in them.
//
// 🔒 AN ELEMENT'S PLACE is exactly the folders `el-<id>`, `el-<id>.<any name>` and `memory-<id>` (the deep memory's space for that
// element) under `<SERVICE_DATA_DIR>/spaces`: an exact name or the dot after it, never a prefix — `el-abcde` never takes `el-abcdef`.
// The shared graph (`lightrag/`), the node's own spaces (`memory`, `memory-root`, owner 'node') and every other element's stay.
// 🔒 The removal waits its turn in the graph's queue (`inTurn`, one run at a time in this server) and holds graph.py's own lock file
// (`lightrag.lock`, the pid inside), so no run of the graph — from this server or another caller — writes into a folder being removed.
import { closeSync, existsSync, lstatSync, openSync, readFileSync, readdirSync, rmSync, unlinkSync, writeSync } from 'node:fs'
import { isAbsolute, join } from 'node:path'
import { inTurn } from '../../../lib/graph/run.mjs'

export const ID = /^[a-z][a-z0-9]{4,23}$/
const LOCK_WAIT_MS = 60_000

const bad = (reason) => ({ status: 400, body: { error: 'bad_request', reason } })

function dataDir() {
  const data = process.env.SERVICE_DATA_DIR ?? ''
  return isAbsolute(data) ? data : null
}

/** The element's own space folders (names), or [] — exact names and `el-<id>.` only. */
export function placeOf(id, spacesDir) {
  if (!existsSync(spacesDir)) return []
  const home = `el-${id}`
  const memory = `memory-${id}`
  return readdirSync(spacesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.isSymbolicLink() && (d.name === home || d.name.startsWith(`${home}.`) || d.name === memory))
    .map((d) => d.name)
    .sort()
}

/** The size of every file under a folder; links are counted as themselves, never followed. */
function sizeOf(path) {
  const st = lstatSync(path)
  if (!st.isDirectory()) return st.size
  let n = 0
  for (const name of readdirSync(path)) n += sizeOf(join(path, name))
  return n
}

function measure(id, spacesDir) {
  const spaces = placeOf(id, spacesDir)
  return { spaces, count: spaces.length, bytes: spaces.reduce((n, s) => n + sizeOf(join(spacesDir, s)), 0) }
}

function alive(pid) {
  try { process.kill(pid, 0); return true } catch (e) { return e.code === 'EPERM' }
}

/** graph.py's lock (`<SERVICE_DATA_DIR>/lightrag.lock`, the holder's pid inside): taken the same way, a dead holder's lock dropped. */
async function withLock(data, fn) {
  const file = join(data, 'lightrag.lock')
  const deadline = Date.now() + LOCK_WAIT_MS
  for (;;) {
    try {
      const fd = openSync(file, 'wx')
      writeSync(fd, String(process.pid))
      closeSync(fd)
      break
    } catch (e) {
      if (e.code !== 'EEXIST') throw e
      let holder = 0
      try { holder = Number(readFileSync(file, 'utf8').trim()) || 0 } catch { /* gone meanwhile */ }
      if (holder && !alive(holder)) { try { unlinkSync(file) } catch { /* another took it */ } continue }
      if (Date.now() > deadline) return { status: 503, body: { error: 'busy', reason: `the graph stayed busy for ${LOCK_WAIT_MS / 1000} s (pid ${holder})` } }
      await new Promise((r) => setTimeout(r, 200))
    }
  }
  try {
    return await fn()
  } finally {
    try { if (readFileSync(file, 'utf8').trim() === String(process.pid)) unlinkSync(file) } catch { /* already gone */ }
  }
}

function checked(input) {
  const id = input?.element
  if (typeof id !== 'string' || !ID.test(id)) return { refused: bad('element must match ^[a-z][a-z0-9]{4,23}$ — the id of an element of the node') }
  if (id === 'node') return { refused: bad("'node' is the node's own place, never an element's") }
  const data = dataDir()
  if (!data) return { refused: { status: 503, body: { error: 'setup', reason: 'SERVICE_DATA_DIR must be an absolute path' } } }
  return { id, spacesDir: join(data, 'spaces'), data }
}

/** GET — what the graph keeps of the element; nothing changes. */
export async function handle(input) {
  const c = checked(input)
  if (c.refused) return c.refused
  const { count, bytes } = measure(c.id, c.spacesDir)
  return { status: 200, body: { ok: true, element: c.id, held: { count, bytes } } }
}

/** DELETE — every space of the element gone; nothing of another element or of the node is touched. */
export async function handleDelete(input) {
  const c = checked(input)
  if (c.refused) return c.refused
  return inTurn(() => withLock(c.data, () => {
    const { spaces, count, bytes } = measure(c.id, c.spacesDir)
    for (const s of spaces) rmSync(join(c.spacesDir, s), { recursive: true, force: true })
    return { status: 200, body: { ok: true, element: c.id, removed: { count, bytes } } }
  }))
}
