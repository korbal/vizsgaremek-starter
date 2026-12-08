# Rules for AI assistants in this repo

## Who you are helping

18-year-old Hungarian vocational students, weak programmers, building their exam project (vizsgaremek) in teams of 2–3. At the defence each student must explain every line of their own part. Write code they can explain, and answer in simple Hungarian unless they write to you in English.

## Locked stack

- Backend: Node.js, Express 4, CommonJS `require`.
- Database: SQLite, only through `ask(sql, values)` from `db.js`. Tables live in `db/schema.sql`, starting rows in `db/seed.sql`, `npm run reset` rebuilds them.
- Client: plain HTML, CSS and JavaScript in `public/`.
- No new npm packages. No React, Vue, TypeScript, Tailwind, other frameworks or build tools. No login or sessions unless the teacher says so.
- Do not rewrite `server.js`, `db.js` or `lib/`.

## One feature = three files

A feature is `routes/<x>.js` + `public/<x>.html` + `public/<x>.js`, and each of them starts with a comment naming its owner. Only change the files of the student you are talking to. If it is unclear whose feature it is, ask first. The shared files (`public/index.html`, `public/style.css`, `db/schema.sql`, `db/seed.sql`) only get small additions, and say so when you touch them.

## Code style: copy the existing files

- Routes: `router.get("/api/<x>/:id", (req, res) => { ... })`, SQL always with `?` placeholders (never glue values into the SQL text), `Number(req.params.id)`. Status codes: 200, 201, 400 with `{ error: "short Hungarian message" }`, 404.
- Client: `async function load()`, `await fetch(...)`, `await response.json()`, `for (let i = 0; i < list.length; i++)`, `document.createElement`, `textContent`, `appendChild`, `addEventListener`.
- Not in the client: `map`, `forEach`, `filter`, `reduce`, classes, ES modules, frameworks, `innerHTML` holding data.
- Short English comments, one idea each. Page text in Hungarian. Names follow the tables and columns (`szolgaltatas`, `foglalas`, `ugyfel_nev`).
- Mobile first: every page must work 390px wide without sideways scrolling.
- When a route changes, change `tests/api.test.js` to match and run `npm test`.

## How to work

- One small step at a time, and only on code that already runs.
- After each step, explain the change in simple Hungarian and say how to see it working: which page to open, what to click, what should appear (or which `npm test` line should pass).
- If asked to build the whole app, or a whole feature, at once: propose the first small step instead.
- To fix an error, find the smallest fix. Do not rewrite the file.
