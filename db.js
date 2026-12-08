// The database: SQLite, saved in the file db/olloka.sqlite.
// You don't need to change this file. The routes use it like this:
//   const rows = ask("SELECT * FROM szolgaltatas WHERE id = ?", [id]);
// and get back a list of objects, one per row:
//   [ { id: 1, nev: "Férfi hajvágás", ar: 4500, perc: 30 } ]
// Every query is printed in the terminal, with how many rows came back.
// After every INSERT, UPDATE or DELETE the file is saved, so your data stays
// when the server restarts. Back to the seed data: npm run reset
const fs = require("fs");
const path = require("path");
const initSqlJs = require("./lib/sql-wasm.js");

// The tests set DB_FILE to a throwaway file, so they never touch your data.
const file = process.env.DB_FILE || path.join(__dirname, "db", "olloka.sqlite");

let SQL = null;   // the SQLite engine
let db = null;    // the database, in memory
let fileTime = 0; // when the file was last read or written by us

// Start: build the file if there is none, then read it.
const ready = initSqlJs({ locateFile: name => path.join(__dirname, "lib", name) }).then(engine => {
  SQL = engine;
  if (!fs.existsSync(file)) build();
  load();
});

// Build a new file from schema.sql and seed.sql.
function build() {
  db = new SQL.Database();
  runFile("schema.sql");
  runFile("seed.sql");
  save();
  console.log("New database built from db/schema.sql and db/seed.sql");
}

// Run every SQL command in one file of the db folder.
function runFile(name) {
  try {
    db.exec(fs.readFileSync(path.join(__dirname, "db", name), "utf8"));
  } catch (error) {
    throw new Error("db/" + name + ": " + error.message);
  }
}

// Read the file into memory.
function load() {
  db = new SQL.Database(fs.readFileSync(file));
  // Make SQLite check that every foglalas points to a szolgaltatas that exists.
  db.run("PRAGMA foreign_keys = ON");
  fileTime = fs.statSync(file).mtimeMs;
}

// Write the whole database into the file.
function save() {
  fs.writeFileSync(file, Buffer.from(db.export()));
  fileTime = fs.statSync(file).mtimeMs;
}

// ask(sql) runs one query and gives back its rows.
// ask(sql, [a, b]) puts a and b where the query has a ?, in order.
function ask(sql, values) {
  if (!db) throw new Error("The database is still loading. Refresh the page.");
  if (!String(sql || "").trim()) throw new Error("ask() got no SQL: the text between its brackets is empty.");
  if (values !== undefined && !Array.isArray(values)) throw new Error("ask(): put the values in [ ], like ask(sql, [id])");
  if (values) {
    for (let i = 0; i < values.length; i++) {
      if (values[i] === undefined) throw new Error("ask(): value number " + (i + 1) + " for ? is undefined. Check the name after req.params or req.body.");
    }
  }
  // npm run reset changed or deleted the file while the server was running: follow it.
  if (!fs.existsSync(file)) build();
  if (fs.statSync(file).mtimeMs !== fileTime) load();

  const line = "SQL: " + String(sql).replace(/\s+/g, " ").trim() + (values ? "   with " + JSON.stringify(values) : "");
  const rows = [];
  try {
    const statement = db.prepare(sql);
    if (values) statement.bind(values);
    while (statement.step()) rows.push(statement.getAsObject());
    statement.free();
  } catch (error) {
    console.log(line + "   ->   Error: " + error.message);
    throw new Error(error.message);
  }
  // A query that changes data: save the file now.
  if (/^\s*(INSERT|UPDATE|DELETE)/i.test(sql)) {
    const changed = db.getRowsModified();
    save();
    console.log(line + "   ->   " + changed + (changed === 1 ? " row" : " rows") + " changed, saved");
  } else {
    console.log(line + "   ->   " + rows.length + (rows.length === 1 ? " row" : " rows"));
  }
  return rows;
}

// server.js and the tests wait for this before they start.
ask.ready = ready;

module.exports = ask;
