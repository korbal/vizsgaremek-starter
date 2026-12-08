// The server of Ollóka. You don't need to change this file.
// Start it:  node --watch server.js   (it restarts by itself every time you save)
// Stop it:   Ctrl+C in this terminal
// Every feature has its routes in its own file in the routes folder.
const fs = require("fs");
const path = require("path");
const express = require("express");
const ask = require("./db");
const app = express();

// Read JSON from the body of POST requests (it lands in req.body).
app.use(express.json());

// localhost:3000/ shows the pages in the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Load every .js file in the routes folder. Each one is a feature.
const files = fs.readdirSync(path.join(__dirname, "routes"));
// A new file there? Restart the server (Ctrl+C, then start it again).
for (let i = 0; i < files.length; i++) {
  if (files[i].endsWith(".js")) {
    app.use(require("./routes/" + files[i]));
    console.log("Routes loaded: routes/" + files[i]);
  }
}

// If a route crashes, send the error as JSON, so the page can show it.
app.use((error, req, res, next) => {
  console.log("Error: " + error.message);
  res.status(error.status || 500).json({ error: error.message });
});

// "node server.js" starts it on port 3000. The tests start it their own way.
if (require.main === module) {
  ask.ready.then(() => {
    app.listen(3000, () => {
      console.log("Listening on http://localhost:3000");
    });
  });
}

module.exports = app;
