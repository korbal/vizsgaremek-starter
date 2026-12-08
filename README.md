# Ollóka: a vizsgaremek starter

[Magyarul](README.hu.md)

## 1. What this is

A tiny but complete web app for a pretend hair salon called Ollóka. It lists, adds and deletes rows, it has two linked tables (every booking points to a service), and it works on a phone.

- Backend: Node.js and Express, a REST API under `/api/...`
- Database: SQLite, in the file `db/olloka.sqlite`
- Web client: plain HTML, CSS and JavaScript in `public/`

It is a base to start from: turn it into your team's app (see 4).

## 2. Run it

At school: download the repo (Code → Download ZIP, then unzip it) or clone it to `H:`. Open the folder in VS Code, open a terminal and type:

```
node --watch server.js
```

Then open http://localhost:3000. There is no `npm install`: Express is already in `node_modules`.

At home: the same. Or, on the repo page: Code → Codespaces → Create codespace, run the same command in its terminal and open port 3000 when it offers.

- Stop the server: Ctrl+C in the terminal.
- Back to the seed data: `npm run reset`
- Check every route: `npm test` (it uses a throwaway copy of the database, your data is safe)

## 3. The files

| File | What it is |
|---|---|
| `server.js` | starts the app and loads every file in `routes/` (given, don't change it) |
| `db.js` | `ask(sql, values)` runs SQL and saves the file after every change (given, don't change it) |
| `db/schema.sql` | the tables (`CREATE TABLE`) |
| `db/seed.sql` | the starting rows (`INSERT`) |
| `db/reset.js` | `npm run reset`: builds the database again from the two `.sql` files |
| `db/olloka.sqlite` | the database file, made on the first start (not in Git) |
| `routes/szolgaltatasok.js` | the services API (owner: Példa Zsófia) |
| `routes/foglalasok.js` | the bookings API (owner: Minta Péter) |
| `public/index.html` | home page, links every feature |
| `public/style.css` | shared style, phone first |
| `public/szolgaltatasok.html` + `.js` | services page: list, add, delete (Példa Zsófia) |
| `public/foglalasok.html` + `.js` | bookings page: list, add, delete (Minta Péter) |
| `tests/api.test.js` | `npm test`: a few checks per route |
| `docs/screens/` | photos of your team's paper app go here |
| `lib/`, `node_modules/` | SQLite (sql.js) and Express, ready to use |
| `AGENTS.md` | rules for any AI assistant in this repo |

The API:

| Request | Answer |
|---|---|
| `GET /api/szolgaltatasok` | every service |
| `GET /api/szolgaltatasok/3` | one service, or 404 |
| `POST /api/szolgaltatasok` with `{ nev, ar, perc }` | 201 and the new row, or 400 if something is missing |
| `DELETE /api/szolgaltatasok/3` | the deleted row, 404, or 400 if it still has bookings |
| `GET /api/foglalasok` | every booking, with the service name (JOIN) |
| `POST /api/foglalasok` with `{ szolgaltatas_id, ugyfel_nev, kezdes }` | 201 and the new row, or 400 |
| `DELETE /api/foglalasok/87` | the deleted row, or 404 |

## 4. Make it yours

1. Pick your two main things in place of `szolgaltatas` and `foglalas` (for example `termek` and `rendeles`). The second one points to the first with an `_id` column.
2. Edit `db/schema.sql` and `db/seed.sql`, then run `npm run reset`. If a `.sql` file has a mistake, the error names the file.
3. Copy one feature's three files and rename them, for example `routes/rendelesek.js`, `public/rendelesek.html`, `public/rendelesek.js`. In the copies, change the table, the columns, the `/api/` address and the Hungarian texts, and put your name in the owner line at the top. Restart the server (Ctrl+C, then start it again) so it loads the new route file.
4. Add a link to the new page in `public/index.html`. Delete the Ollóka files you no longer need, and change `tests/api.test.js` to your addresses and columns.
5. One person per feature: each feature has one owner, and only the owner changes its three files. The shared files (`index.html`, `style.css`, `schema.sql`, `seed.sql`) you change together. Put the photos of your paper app in `docs/screens/`.

## 5. Using AI with this repo

Use exactly three kinds of prompts:

- **Explain:** "Explain routes/foglalasok.js line by line, simply, in Hungarian."
- **Convert:** "Make a copy of the foglalasok feature for `<my thing>` with these columns: …", or "Turn this JSON into INSERT lines for seed.sql."
- **Fix:** "Here is the error and the file. What is wrong? Smallest fix only."

The rule: AI only changes code that already runs, one change at a time. If it breaks, undo. (Commit before each AI change, then undo is one click: Source Control → Discard Changes.)
