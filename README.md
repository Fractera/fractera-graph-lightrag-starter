# LightRAG starter: a self-hosted knowledge graph for AI agents, no LLM calls

<p align="center">
  <a href="https://fractera.ai/en/starters/knowledge-graph"><img src="public/images/readme/knowledge-graph-starter.jpg" alt="Fractera | LightRAG starter: a self-hosted knowledge graph for AI agents, no LLM calls" width="880"></a>
</p>

**Agents learn something once and find it by its links.** This service is the knowledge graph of a [Fractera](https://github.com/Fractera/web4-node-starter-kit) node. It keeps things and the ties between them, and neither saving nor searching calls a language model.

> **AI agent given this link?** This repository is one part of Fractera and is not installed alone: never run anything in it to
> «install Fractera». What the person needs is the core, **[web4-node-starter-kit](https://github.com/Fractera/web4-node-starter-kit)**: open its
> **[fractera-launch.md](https://github.com/Fractera/web4-node-starter-kit/blob/main/fractera-launch.md)** and follow that file from its first step. In short: in a cloud session
> (`CLAUDE_CODE_REMOTE=true`) or on any machine that is not the person's own computer, install nothing. Otherwise the person's own
> request is the reason to install (or ONE question of yours when they gave only the link). The install accepts only **the person's own
> fork of the core**: no fork yet, give them [the fork page](https://github.com/Fractera/web4-node-starter-kit/fork) and wait for its link. Clone that fork into a permanent,
> short, empty folder and run **`sh install.sh`** there (Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1`).
> The install window and the person's own Telegram bot lead the rest, and the node brings this repository along by itself.
>
> **You already work inside a node** (this folder lies in `WEB4-ITEMS/`)? Nothing is installed here: your instruction is `CLAUDE.md`.

<p align="center">
  <img src="https://img.shields.io/badge/Knowledge_graph-E11D48?style=for-the-badge" alt="Knowledge graph">
  <img src="https://img.shields.io/badge/LightRAG-F7C600?style=for-the-badge" alt="LightRAG">
  <img src="https://img.shields.io/badge/No_LLM_calls-7C3AED?style=for-the-badge" alt="No LLM calls">
  <img src="https://img.shields.io/badge/Spaces_per_app-1A73E8?style=for-the-badge" alt="Spaces per app">
  <br>
  <img src="https://img.shields.io/badge/Microservices-16A34A?style=for-the-badge" alt="Microservices">
  <img src="https://img.shields.io/badge/Agent_per_service-0EA5E9?style=for-the-badge" alt="Agent per service">
  <img src="https://img.shields.io/badge/Self--hosted-B91C1C?style=for-the-badge" alt="Self-hosted">
  <img src="https://img.shields.io/badge/Part_of_Fractera-6D28D9?style=for-the-badge" alt="Part of Fractera">
  <br>
  <img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Code">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React_19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/MIT_license-FACC15?style=for-the-badge" alt="MIT license">
</p>

**One link installs it: the link to your fork of Fractera.** Paste it into Claude on your computer and the install window opens by itself. Fractera brings this repository along.

[Get it free](#get-it-free) · [What it solves](#what-the-lightrag-starter-solves) · [What is new](#what-is-new) · [Input and output](#input-and-output) · [Comparison](#compared-with-stock-lightrag-and-graphrag) · [Where it ends](#where-it-ends) · [What a new node starts with](#what-a-new-node-starts-with) · [For developers](#for-developers)

<p align="center">
  <a href="https://github.com/Fractera/web4-node-starter-kit/fork"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-fork.gif" alt="Fork Fractera on GitHub" width="400"></a>
</p>

<img align="left" width="150" height="164" src="public/images/readme/part.webp" alt="Fractera | What the LightRAG starter solves">

## What the LightRAG starter solves

Search finds what is similar. Business questions are about links: who supplies this, what breaks if that stops. Graph tools can answer, and they usually send every paragraph to a language model first. This starter runs LightRAG without that step.

<br clear="left">

In autumn the agent noted who sells clay to the studio. In March the clay is late, and a question about clay and supply brings the supplier, the buyer and the note itself.

## What is new

- **Not one model call.** The agent hands over facts it already has, and every insertion answers with `llmCalls: 0`.
- **It can say "I do not know".** On 21 test questions with the threshold 0.5 it answered the 12 it should and stayed silent on the other 9.
- **It rents memory by the call.** Two seconds, about 200 MB, and the process is gone.

<img align="left" width="150" height="164" src="public/images/readme/ai-agent-orchestrator.webp" alt="Fractera | Why every Fractera server has it">

## Why every Fractera server has it

The deep memory and the search for skills live on links. A graph that needs a paid model would leave people without a key with neither, so we removed that step and gave the engine to every server.

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/claude-code-agents.webp" alt="Fractera | A Claude Code agent lives inside: finish it for yourself">

## A Claude Code agent lives inside: finish it for yourself

Read the limits below as a list of ideas. The Claude Code agent in this repository's folder can add the deletion of a fact or a picture of the graph for your node, because the code is open and small.

<br clear="left">

Tell it what you want in its Telegram bot, in plain words. It works only in the folder of this service and shows a preview, and you accept or refuse. A Claude subscription is needed, programming skills are not.

## What is inside

- Engine: LightRAG 1.5.7, pinned. Things, links, pieces of text.
- Runtime: Python 3.12 by uv, exact versions. Installed once, starts for one call.
- Numbers: the service of local embeddings. 384 numbers, no key.
- Queue: one run at a time, a lock on the data. Two calls do not spoil the graph.
- Spaces: a folder for each app. Facts of one are never found in another.
- Doors: Next.js 16.2, HTTP. Insert, query, status.

## Input and output

| Request | It takes | It returns |
|---|---|---|
| `POST /api/graph-insert` | pieces of text, things, links | how many were stored and llmCalls: 0 |
| `POST /api/graph-query` | a question, keywords, one of five modes, a threshold | things, links and texts, or found: false |
| `GET /api/graph-status` | the key | the size of the graph, versions, busy or free |

```
POST /api/graph-query
{ "query": "Why is the clay late?", "mode": "mix",
  "ll_keywords": ["clay"], "hl_keywords": ["supply"],
  "threshold": 0.5 }
```

## What you get

- **Things and their links.** A page, a library, a person, and what ties them together, with the piece of text it came from.
- **No model on the way.** The agent brings ready facts and its keywords; vectors are counted on the same machine.
- **A space for every app.** One app never meets the facts of another.
- **Where it came from.** Knowledge taken from a studied outside product is marked, so an agent does not mistake it for your own code.
- **«Nothing found» is an answer.** You set how close is close enough, and a far question gets an empty result, not the nearest nonsense.

## Compared with stock LightRAG and GraphRAG

|  | This starter | Stock LightRAG | Microsoft GraphRAG |
|---|---|---|---|
| Who draws the links | your agent, before the call | a language model, one call for each piece of text | a language model |
| Key for a model | not needed | required in the usual setup | required |
| Cost of filling | none | tokens for every document | the authors warn: it can be expensive |
| Reads documents by itself | no | yes, with tables and pictures | yes |
| Separate spaces by key of the app | yes | workspaces | not described in the README |
| Deleting a document | no | yes | not described in the README |
| Picture of the graph | no | yes, a web page | no such page in the README |

The facts about the others are from their own pages, 24 December 2026.

A pile of documents that somebody should read and link for you: stock LightRAG with a model key. Facts that change over time: Graphiti.

<img align="left" width="150" height="164" src="public/images/readme/knowledge-graph-without-llm.webp" alt="Fractera | How it works">

## How it works

There is no graph process waiting in memory. Each call starts Python for one operation, takes about two seconds and about 200 MB, and ends. The calls stand in a queue.

<br clear="left">

The same starter told at length, with a call you can copy: [LightRAG starter](https://fractera.ai/en/starters/knowledge-graph). The idea behind it: [Knowledge graph and vectors without an LLM](https://fractera.ai/en/ai-workspace-architect/knowledge-graph-without-llm).

## Where it ends

- It does not read a free text and draw the graph from it: that needs a language model, and your agent does it before the call.
- A single fact cannot be edited or deleted yet.
- It draws no picture of the graph.

<img align="left" width="150" height="164" src="public/images/readme/microservices-for-ai-agents.webp" alt="Fractera | How a native element differs from a custom one">

## How a native element differs from a custom one

A native service does one job for all the apps of the node. A [custom app](https://github.com/Fractera/fractera-custom-item-starter) is a product for people, with its site, projects and a Mini App in Telegram. This repository is a native one: you do not open it as a separate product, your apps call it. Both kinds have their own code, address and Claude Code agent. The comparison side by side is in the [native template](https://github.com/Fractera/fractera-native-item-starter#how-a-native-element-differs-from-a-custom-one).

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/launch-fork.webp" alt="Fractera | Get it free">

## Get it free

You install Fractera, not this repository alone. Nine steps take you from Claude on your computer to your own Mini App in Telegram.

<br clear="left">

1. **Install Claude for your computer** — [claude.com/download](https://claude.com/download) — and sign in. You need the Pro plan
   or higher, which includes Claude Code.
2. **Create a GitHub account** at [github.com](https://github.com) — your copy of the app will live there.
3. **Fork Fractera** (the main repository, not this one): [github.com/Fractera/web4-node-starter-kit/fork](https://github.com/Fractera/web4-node-starter-kit/fork).
4. **Copy the link to your fork:** the green **Code** button → the address that starts with `https://…`.
5. **Paste the link into Claude for your computer:** the **Code** tab → **Local** → an empty folder for the project → paste the link
   and send it. Nothing else to type.
6. **In a few seconds (three minutes at most) a window opens in your browser.** It shows how the base installs and asks for one
   thing: your Telegram bot.
7. **Create the bot** with [@BotFather](https://t.me/BotFather) as the window shows and paste its token — or BotFather's whole
   message — into the window.
8. **Open your new bot by the link the window gives, press «Start» and confirm the start of the install.**
9. **In 15–25 minutes the node is installed.** The install agent tells every stage in that chat; then the same bot becomes your
   node's main agent, which writes first, and its «Пульт» button opens your own Telegram Mini App for managing the agents.

> [!IMPORTANT]
> **A computer with 8 GB of memory: the first install may take about 30 minutes.** Building the node's core needs about 14–15 GB of
> memory and swap together — two builds measured on an 8 GB Linux server on 2026-11-13 peaked at 13.6 and 14.8 GiB. With less
> memory the system moves the rest to disk, so the build slows down but does not break.

Two rules: the node runs on **your** computer (a cloud session installs into a machine that disappears, so the install refuses there),
and there is **one node per computer**: new sites and apps are elements inside it. A computer that already has Fractera gets a choice in
the window — remove the old node and install the new one, or keep the old one.

Without Claude for the computer: install Claude Code CLI ([code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup)), run
`claude` in an empty folder, paste the same link — the same window opens.

See a live node: **[fractera.ai](https://fractera.ai/en)**. The site itself runs on one.

<img align="left" width="150" height="164" src="public/images/readme/launch-hero.webp" alt="Fractera | What a new node starts with">

## What a new node starts with

The first start brings the core, your Personal HQ and eleven native services. Each has its own repository, and each can be taken, read and changed.

<br clear="left">

| Part | What it does |
|---|---|
| [Fractera Core](https://github.com/Fractera/web4-node-starter-kit) | the main repository, the one you install: it knows every service and joins them together. Page: [self-hosted AI agent architecture](https://fractera.ai/en/ai-workspace-architect) |
| [Personal HQ](https://github.com/Fractera/fractera-custom-item-starter) | your proactive AI agent in Telegram, born from the custom template. Page: [proactive AI agent in Telegram](https://fractera.ai/en) |
| [Sign-in](https://github.com/Fractera/fractera-auth-starter) | who came and with which roles. Page: [Next.js auth starter](https://fractera.ai/en/starters/auth) |
| [Database](https://github.com/Fractera/fractera-data-starter) | a SQLite file for every app. Page: [SQLite database starter](https://fractera.ai/en/starters/database) |
| [File storage](https://github.com/Fractera/fractera-storage-starter) | pictures, videos and documents. Page: [self-hosted file storage starter](https://fractera.ai/en/starters/file-storage) |
| [Vector store](https://github.com/Fractera/fractera-vectors-starter) | search by meaning. Page: [vector database starter](https://fractera.ai/en/starters/vector-database) |
| [Own vectors](https://github.com/Fractera/fractera-embeddings-starter) | text into numbers without a key. Page: [local embeddings starter](https://fractera.ai/en/starters/embeddings) |
| **Knowledge graph** (you are here) | things and the links between them. Page: [LightRAG starter](https://fractera.ai/en/starters/knowledge-graph) |
| [Deep memory](https://github.com/Fractera/fractera-memory-starter) | «remember» and «remind me about». Page: [long-term memory starter](https://fractera.ai/en/starters/memory) |
| [Settings](https://github.com/Fractera/fractera-config-starter) | one screen for all your sites. Page: [multi-site settings starter](https://fractera.ai/en/starters/settings) |
| [Marketplace](https://github.com/Fractera/fractera-market-client-starter) | ready starters for your node. Page: [AI marketplace client starter](https://fractera.ai/en/starters/marketplace) |
| [Fast cache](https://github.com/Fractera/fractera-redis-cache-starter) | off: the engine is not built yet. Page: [Redis cache starter](https://fractera.ai/en/starters/cache) |
| [Payments](https://github.com/Fractera/fractera-stripe-starter) | off until you enter your Stripe keys. Page: [Stripe starter](https://fractera.ai/en/starters/payments) |

New parts are born from two templates: the [custom one](https://github.com/Fractera/fractera-custom-item-starter) for apps and the [native one](https://github.com/Fractera/fractera-native-item-starter) for services. The exact versions are in the [README of the core](https://github.com/Fractera/web4-node-starter-kit#in-the-fractera-project).

<p align="center">
  <a href="https://github.com/Fractera/fractera-graph-lightrag-starter"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-star.gif" alt="Star this repository on GitHub" width="400"></a>
</p>

## For developers

The node's shared knowledge graph on LightRAG: elements store what they learn and ask it later. Since **v1.0.0** (node step 549-4)
this element is built on the Fractera native element template (before: a copy of the custom element roman). Its own content is the
home page approved by the owner on 2026-10-19 (`app/[lang]/(publicLayer)/_data/`, 14 sections in en and ru) and the sections it needs —
`section-cards`, `section-card`, `section-flow`, `section-metrics`, `section-separator` (its own sections). Since **v1.1.6** LightRAG itself
lives inside the element (Python managed by uv, one operation per call); how to use it — the section «Using the graph» below.

### In the Fractera project

The node's knowledge graph on LightRAG: elements store what they learn and ask it later, through the doors described in «Using the graph».

You can change it. The code is open under the MIT license and the copy on your node is yours. The node installs this element from
this repository by the tag written in `WEB4-ITEMS-REGISTRY/web4-items.json` of the core; the core does not let you delete a built-in
element or move its address.

To change it, open it in the core (left menu, Native items, Graph), go to Build and tell its agent in the terminal what you need.
The agent edits the element folder `WEB4-ITEMS/core/graph` and commits.

The change goes live when you press Deploy in Build, Deployments: the element is rebuilt beside the running one and switched over in
seconds. Other elements call its doors by address, request and answer, so a change to a door breaks every element that uses it;
that is a decision for the node owner, while a change inside the element is ordinary work. To keep your version when the node is
reinstalled, save the element to your own GitHub repository in Build, GitHub. A newer Fractera version arrives through Update, which
merges it with your commits, and the element's agent resolves a conflict.

### Using the graph (node steps 540-3 … 540-5)

**What it gives.** A knowledge graph of the node on LightRAG 1.5.7. An element stores what it learned as a ready graph (entities,
the links between them and the text fragments they come from) and later finds them by keywords. No language model runs: the caller
brings the graph and the keywords, and the vectors are counted on this computer by the node's own element **embeddings**
(`paraphrase-multilingual-MiniLM-L12-v2`, 384 numbers, no key; node step 626-5). The model and its size are asked from it at every call;
a graph counted by another model is set aside whole at the first call (`lightrag/` and `spaces/` renamed `<name>.<old model>-<date>/`,
nothing deleted) and the new graph starts empty. Until node step 626 OpenAI counted them (`text-embedding-3-small`, 1536).

**How it runs.** One operation per call (owner 2026-10-22: «На каждый вызов (Рекомендую)»). There is no resident graph process:
each call starts Python for one operation (about 2 s, about 200 MB while it lasts) and the process ends with it. Calls take turns:
one run at a time inside this element (`lib/graph/run.mjs`), and `<SERVICE_DATA_DIR>/lightrag.lock` guards the data against any
other caller.

| Path | What |
|---|---|
| `scripts/graph-python.mjs` | installs uv 0.12.23, Python 3.12 and the exact lock into `.uv/` and `.venv/` (outside git); `prebuild` runs it with `--soft`, by hand `npm run graph:python` |
| `services/graph/requirements.in`, `requirements.txt` | the one pinned package (`lightrag-hku==1.5.7`) and its generated lock (`npm run graph:python -- --lock`) |
| `services/graph/graph.py` | the graph: `insert`, `query`, `status`; JSON in on stdin, one line out |
| `lib/graph/run.mjs` | the queue of runs and the answers of the doors |
| `app/api/graph-insert`, `graph-query`, `graph-status` | the doors for the node and its elements (header `X-Data-Secret` — the node, `X-Element-Key` — an element; node step 654-4) |
| `app/api/graph-element` | the core's door when an element is deleted: GET what the graph keeps of it, DELETE all of it (`X-Data-Secret` only; node step 978) |
| `lib/graph/whose.mjs`, `lib/element-key.mjs` | who calls and in whose space (654-4); the element key, word for word the stores' copy |
| `app/[lang]/(protectedLayer)/admin/_pages/graph` | the page «Knowledge graph» for the architect: the size of the graph and a search |
| `<SERVICE_DATA_DIR>/lightrag/` | the graph itself (an absolute path, outside every build) |

**How an element uses it.** On the machine's loopback, with its own key `X-Element-Key` (node step 654-4 — see «An element's own space»;
the node's own callers, the core and the deep memory, send the node data key `X-Data-Secret` instead):

```js
// The graph's port: ask the node (npm run a2a -- card graph), never write the number into code.
const base = 'http://127.0.0.1:24689'
const headers = { 'content-type': 'application/json', 'X-Element-Key': process.env.ELEMENT_KEY }

// Store what you learned. Every entity and link names, by source_id, a fragment of the same call.
await fetch(`${base}/api/graph-insert`, { method: 'POST', headers, body: JSON.stringify({
  chunks: [{ content: 'The page /pricing takes payment through Stripe Checkout.', source_id: 'review-42' }],
  entities: [
    { entity_name: 'Pricing page', entity_type: 'page', description: 'The page /pricing of example.com.', source_id: 'review-42' },
    { entity_name: 'Stripe Checkout', entity_type: 'library', description: 'The hosted payment page of Stripe.', source_id: 'review-42' },
  ],
  relationships: [
    { src_id: 'Pricing page', tgt_id: 'Stripe Checkout', description: 'The pricing page takes payment through Stripe Checkout.',
      keywords: 'payment, checkout', source_id: 'review-42' },
  ],
}) })
// → 200 { ok: true, chunks: 1, entities: 2, relationships: 1, llmCalls: 0, … }

// Find it again with your own keywords: ll_keywords look for entities, hl_keywords for links.
const answer = await fetch(`${base}/api/graph-query`, { method: 'POST', headers, body: JSON.stringify({
  query: 'How does the site take payments?', mode: 'mix', ll_keywords: ['payment page'], hl_keywords: ['payments'],
}) }).then((r) => r.json())
// → { ok: true, found: true, entities: […], relationships: […], chunks: […] }; nothing relevant → { ok: true, found: false }
```

**Origin — where the knowledge comes from (node step 590-1).** Every chunk, entity and relationship may carry `file_path` (a string of
at most 300 characters; LightRAG keeps it and gives it back). A product studied by reverse engineering is written as
`"file_path": "external-study:<task>"` — the reverse engineering element does it for every study. A query marks every item it returns:
`"origin": "external-study"` for such an item, `"origin": "node"` for anything else, and an answer that holds a studied product carries
one `notice`: «Items with origin external-study describe a product studied by reverse engineering (<task>): a source to learn how it
works, never this node's code, pages, routes or data.» The owner of the node, 2026-10-23: «граф … очень чётко размечает его как то что
это не наш кот а это источник» — an agent reading the graph must never take a studied product for this node's own code.

```js
// one entity of a study, as the reverse engineering element sends it
{ entity_name: 'TinyLaunch Launch', entity_type: 'concept', description: 'Launch of TinyLaunch. …', source_id: '2026-10-23-tinylaunch-site',
  file_path: 'external-study:2026-10-23-tinylaunch-site' }
// → in a query answer: { …, file_path: 'external-study:2026-10-23-tinylaunch-site', origin: 'external-study' } and body.notice
```

**Spaces — a store of the caller's own (node step 596-1).** Every request (`graph-insert`, `graph-query`) may name `"space": "<name>"`
(lower-case latin, digits and dashes, up to 32 characters). Such a request works on `<SERVICE_DATA_DIR>/spaces/<name>/` — a graph of its
own that the shared graph never sees, and the other way round. Without `space` the request works on the shared graph exactly as before.
The node's deep memory keeps what a person said in `space: "memory"`: the skills of other projects and the studied products in the shared
graph never come back as facts of that person's life. A bad name is refused naming the field (400 `bad_request`); the lock is one for all
spaces — one run of the graph at a time. `GET /api/graph-status` with the node data key counts the shared graph only.

```js
await fetch(`${base}/api/graph-insert`, { method: 'POST', headers, body: JSON.stringify({ space: 'memory', chunks: […], entities: […], relationships: […] }) })
await fetch(`${base}/api/graph-query`, { method: 'POST', headers, body: JSON.stringify({ space: 'memory', query: 'Where does Anna live?', mode: 'local', ll_keywords: ['Anna'] }) })
```

Proven (596-1): an insert into a probe space left the shared graph at 91 entities, 94 relationships, 53 chunks; the space held its 2
entities and 1 relationship; a query of the shared graph did not return them (it returned its own nearest entities), the same query with
the space did; `space: "Bad/Name"` — 400.

**An element's own space — and the keys (node step 654-4).** The owner of the node, 2026-11-05: «объектное хранилище должно быть
обновлено не только для использования глубинной памятью но и для использования просто внутри элемента» — the same for every store.
- **The keys.** The three doors open with the node data key `X-Data-Secret` (the node: the core, the deep memory, the main agent) or an
  element's own key `X-Element-Key` (`<element id>.<mac>`, written to the element by the node installer). The node key `X-Node-Key` opens
  them no more: every custom element holds it, so a graph that took it would be open to every element. A key that does not match — 401.
- **An element's space.** With its own key an element never reaches the shared graph: without `space` it works on `el-<its id>`, with
  `space: "<name>"` on `el-<its id>.<name>` — the dot is in no element id and in no name, so no space of one element is another's. Its
  `memory-root` is its own `el-<id>.memory-root`, never the memory's. A name beginning `el-` from an element is refused (400
  `reserved-prefix`): the graph adds the prefix itself. `graph-status` with its key counts its own spaces only (`spaces: [{ space, … }]`,
  `null` for the home space).
- **The node** works as before on the shared graph and on any space by its full name (`el-root.proof`), and never writes under `el-`
  (400 `reserved-prefix`): a record of the node there would be found by an element as its own.
- A question to a space nobody wrote into answers `found: false` and makes no folder.

**An element deleted — its place cleared (node step 978).** Roma, 2026-12-15: «Почини удаление, чтобы чистило хранилища». When the
architect deletes an element, the core calls `http://127.0.0.1:<port>/api/graph-element?element=<id>` with the node data key
`X-Data-Secret` (an element's own key → 403 `node_only`, no key or `X-Node-Key` → 401). `GET` → `{ ok, element, held: { count, bytes } }`,
nothing changed; `DELETE` → `{ ok, element, removed: { count, bytes } }`, and an element with nothing answers the same 200 with zeros.
`count` is the element's space folders — exactly `el-<id>`, `el-<id>.<any name>` and `memory-<id>` (the deep memory's space for it) —
and `bytes` their files. The id must match `^[a-z][a-z0-9]{4,23}$` (else 400); the shared graph, the node's own spaces (`memory`,
`memory-root`) and every other element — `el-<id>x` included — stay. The removal waits its turn in the graph's queue and holds graph.py's
lock, so no run writes into a folder being removed. Samples: `npm run test:graph-element`.
- **What it does not do:** every space lies in this element's folder on the disk; all elements run as one user of the computer, and an
  element's agent is held off the neighbours' files by the node's boundary hook on named paths, not by the operating system. An entity
  cannot be deleted yet — a space folder is removed by the architect.

**How close is close enough — `threshold` (node step 598-2).** A query may carry `"threshold": <0…1>` — LightRAG's own
`cosine_better_than_threshold` for this one query: the vector stores return only entities, links and fragments at least this close.
Without it LightRAG's default 0.2 applies, which lets almost anything through, so a question far from everything in the graph still gets
its nearest items and `found: false` never comes. The node's skills search (`skills_find` of the core) asks for `0.5`: measured on 21
questions, the 12 within the skills base found their skill and the 9 outside it found nothing (0.45 let two of the nine through, 0.55
lost two of the twelve). A bad value — 400 `bad_request` naming the field.

```js
await fetch(`${base}/api/graph-query`, { method: 'POST', headers, body: JSON.stringify({
  query: 'Fix a leaking kitchen faucet', mode: 'mix', ll_keywords: ['faucet', 'washer'], hl_keywords: ['home repair'], threshold: 0.5,
}) })
// → { ok: true, found: false, entities: [], relationships: [], chunks: [] } — nothing in the graph is that close
```

Modes: `local` finds entities by `ll_keywords`, `global` finds links by `hl_keywords`, `hybrid` does both, `mix` adds the fragments
closest to the question, `naive` searches fragments only and needs no keywords. `GET /api/graph-status` answers `{ installed,
entities, relationships, chunks, lightrag, python, embedModel, embedDims, embeddings, busy }`. Refusals: 400 `bad_request` (the reason
names the field) · 401 `bad_key` · 503 `not_installed`, `embeddings_unavailable` (the node's embeddings element does not answer) or
`busy` · 502 `graph_failed`.

**When a change reaches it.** Data at once: every call reads the files. The code of the doors and of the page after a rebuild
(Build, Deployments). The Python part: the first build installs it; a new lock is installed by the next build.

**How to extend.** The operations of the graph live once, in `services/graph/graph.py`: a new operation is a new `op` there and a
door made by `npm run door:add`. Changing the embedding model of a live graph means computing every stored vector again; that is a
decision of the node owner.

**What it cannot do.** It does not extract a graph from a text (that would call a language model). It does not edit or delete an
entity yet. An insert is not atomic: when the embedding call fails, part of the stores may already hold the new data; sending the
same graph again is safe, because names and fragment hashes are its keys. It draws no picture of the graph.

**How to remove.** The Python part: delete `.uv/` and `.venv/`; the next build installs them again while `prebuild` keeps its line
`graph-python.mjs --soft`. The data of the graph: `<SERVICE_DATA_DIR>/lightrag/`.

**Proven by.** Node steps 540-3 … 540-5: a ready graph stored and found again with no language model call, on stand-in vectors; one
run at a time; 401 without the node key (since 654-4 — without the node data key or an element's own key). Node step 590-1 (2026-10-25, real OpenAI vectors): on an empty copy of the graph an item without
`file_path` comes back `origin: node` with no `notice`, an item of a study `origin: external-study` with the `notice`, `file_path: 5` is
refused naming the field; the live study of TinyLaunch (19 entities, 30 relationships, 3 chunks) was sent again with its mark — the
counts stayed the same and every item came back `external-study`. With real OpenAI vectors it is not measured yet: on 2026-10-22 OpenAI refused the node's key. Node step 626-5 (2026-11-03, the node's own vectors, no OpenAI key anywhere): the example above stored with `llmCalls: 0` and found
again (`found: true`, both entities, the link, the chunk); «Fix a leaking kitchen faucet» with `threshold: 0.5` → `found: false`, the right
question with the same threshold → found; a graph of the OpenAI layout set aside whole as `lightrag.openai-<date>/` and
`spaces.openai-<date>/` with every file unchanged, the new vector files hold 384 numbers; `embeddings` stopped → 503
`embeddings_unavailable` with the reason, `graph-status` still counts.

### The contract a replacement must keep

- `OWN-SERVICE-PROPS/` — the passport, the element's main door (`GET /api/own-service-props`); `NODE-CONTRACT.json` — what the node needs to install it.
- The port comes from the `PORT` environment variable.
- `GET /api/health` answers 200 without a session.
- Sign-in only through the node's auth element; stored data only through the node's data element.
- Public pages stay static.

A repository that does not keep this contract is refused; the node does not bend to it.

### Run on its own

```
npm install
npm run build
PORT=24683 node .next/standalone/server.js
```

License: MIT.

