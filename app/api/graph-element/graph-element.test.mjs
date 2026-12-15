// Samples of the door graph-element (`npm run test:graph-element`): exit code 1 on any miss. Node step 978.
// A throw-away SERVICE_DATA_DIR in the system's temp folder: a fake element's place (held → removed → held zero) and, beside it, the
// places it must never touch — another element whose id starts with the fake one, the node's own spaces and the shared graph.
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { handle, handleDelete } from './graph-element.mjs'

const data = mkdtempSync(join(tmpdir(), 'graph-element-test-'))
process.env.SERVICE_DATA_DIR = data
const spaces = join(data, 'spaces')
const put = (dir, file, bytes) => { mkdirSync(join(spaces, dir), { recursive: true }); writeFileSync(join(spaces, dir, file), 'x'.repeat(bytes)) }

const FAKE = 'zzfake978'
put(`el-${FAKE}`, 'kv_store.json', 100)
put(`el-${FAKE}.projects`, 'vdb.json', 50)
mkdirSync(join(spaces, `el-${FAKE}.projects`, 'deep'), { recursive: true })
writeFileSync(join(spaces, `el-${FAKE}.projects`, 'deep', 'graph.graphml'), 'y'.repeat(25))
put(`memory-${FAKE}`, 'kv_store.json', 10)
// Never this element's: a longer id that starts with it, the node's own places, the shared graph.
const OTHERS = [`el-${FAKE}x`, `el-${FAKE}x.projects`, `memory-${FAKE}x`, 'el-zzother1', 'memory', 'memory-root', 'memory-node']
for (const o of OTHERS) put(o, 'kv_store.json', 7)
mkdirSync(join(data, 'lightrag'), { recursive: true })
writeFileSync(join(data, 'lightrag', 'kv_store.json'), 'z')
// A lock left by a dead run must not stop the removal (graph.py drops it the same way).
writeFileSync(join(data, 'lightrag.lock'), '999999')

let failures = 0
const expect = async (label, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) failures++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${ok ? '' : `\n     got  ${JSON.stringify(got)}\n     want ${JSON.stringify(want)}`}`)
}
const check = (label, ok) => { if (!ok) failures++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}`) }

try {
  await expect('held: three spaces, 185 bytes', await handle({ element: FAKE }),
    { status: 200, body: { ok: true, element: FAKE, held: { count: 3, bytes: 185 } } })
  check('GET changed nothing', existsSync(join(spaces, `el-${FAKE}`)))
  await expect('removed: the same three spaces', await handleDelete({ element: FAKE }),
    { status: 200, body: { ok: true, element: FAKE, removed: { count: 3, bytes: 185 } } })
  await expect('held after removal: zeros', await handle({ element: FAKE }),
    { status: 200, body: { ok: true, element: FAKE, held: { count: 0, bytes: 0 } } })
  await expect('removed again: the same 200 with zeros', await handleDelete({ element: FAKE }),
    { status: 200, body: { ok: true, element: FAKE, removed: { count: 0, bytes: 0 } } })
  // Negative control: every other place stays whole.
  for (const o of OTHERS) check(`untouched: ${o}`, existsSync(join(spaces, o, 'kv_store.json')))
  check('untouched: the shared graph', existsSync(join(data, 'lightrag', 'kv_store.json')))
  await expect('the neighbour still holds its own', await handle({ element: `${FAKE}x` }),
    { status: 200, body: { ok: true, element: `${FAKE}x`, held: { count: 3, bytes: 21 } } })
  check('the dead lock is gone, no lock of ours left', !existsSync(join(data, 'lightrag.lock')))
  // Refused ids: 400, nothing touched.
  const refused = { status: 400, body: { error: 'bad_request', reason: 'element must match ^[a-z][a-z0-9]{4,23}$ — the id of an element of the node' } }
  for (const element of [undefined, '', 'node', 'ab', '../spaces', 'el-zzother1', 'Zzother1', 'zz.other', 'a'.repeat(25)]) {
    await expect(`refused: ${JSON.stringify(element)}`, await handleDelete({ element }), refused)
  }
  check('after the refusals the other element is whole', existsSync(join(spaces, 'el-zzother1', 'kv_store.json')))
} finally {
  rmSync(data, { recursive: true, force: true })
}

if (failures) { console.error(`===TEST_GRAPH_ELEMENT_FAILED=== ${failures}`); process.exit(1) }
console.log('===TEST_GRAPH_ELEMENT_OK===')
