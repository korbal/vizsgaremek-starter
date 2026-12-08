// npm run reset: delete db/olloka.sqlite and build it again from schema.sql and seed.sql.
// It works while the server runs too: the server reads the new file before its next query.
const fs = require("fs");
const path = require("path");

fs.rmSync(path.join(__dirname, "olloka.sqlite"), { force: true });
console.log("Deleted db/olloka.sqlite");

// db.js finds no file, so it builds a new one.
const ask = require("../db");
ask.ready.then(() => {
  console.log("Done: the database holds the seed data again. Refresh the page.");
});
