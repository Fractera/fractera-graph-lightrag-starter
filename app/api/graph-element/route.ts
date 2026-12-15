// @api tell or remove what the graph keeps of one element
import { NextRequest, NextResponse } from "next/server"
import { NO_STORE } from "@/lib/node-key"
import { refusal } from "@/lib/graph/door"
import { callerOf } from "@/lib/graph/whose.mjs"
import { handle, handleDelete } from "./graph-element.mjs"

// DOOR graph-element — made by `npm run door:add` (node step 548-16), node step 978. The core calls it on the machine's loopback
// (http://127.0.0.1:<port>/api/graph-element?element=<id>) when the architect deletes an element: GET tells what the graph keeps of
// that element, DELETE removes it. 🔒 The node data key alone (X-Data-Secret): an element's own key — even a valid one — is 403, no key
// or X-Node-Key is 401 (`whose.mjs`). The work is in ./graph-element.mjs — this file checks the caller and turns JSON in and out.
export const dynamic = "force-dynamic"

function nodeOnly(req: NextRequest) {
  const caller = callerOf(req.headers)
  if ("refused" in caller) return refusal(caller.refused)
  if (caller.scope !== "node") {
    return refusal({ status: 403, body: { error: "node_only", reason: "an element's place is told and removed by the node (X-Data-Secret) alone, never by an element's own key" } })
  }
  return null
}

export async function GET(req: NextRequest) {
  const refused = nodeOnly(req)
  if (refused) return refused
  const { status, body } = await handle(Object.fromEntries(req.nextUrl.searchParams))
  return NextResponse.json(body, { status, headers: NO_STORE })
}

export async function DELETE(req: NextRequest) {
  const refused = nodeOnly(req)
  if (refused) return refused
  const { status, body } = await handleDelete(Object.fromEntries(req.nextUrl.searchParams))
  return NextResponse.json(body, { status, headers: NO_STORE })
}
