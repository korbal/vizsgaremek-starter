// Owner: Példa Zsófia. Feature: szolgáltatások (the price list of the salon).
// Her files: routes/szolgaltatasok.js, public/szolgaltatasok.html, public/szolgaltatasok.js
// The routes of the szolgaltatas table. server.js loads this file by itself.
const express = require("express");
const ask = require("../db");
const router = express.Router();

// Every service, cheapest first.
router.get("/api/szolgaltatasok", (req, res) => {
  const rows = ask("SELECT * FROM szolgaltatas ORDER BY ar");
  res.json(rows);
});

// One service, by its id. Example: /api/szolgaltatasok/3
router.get("/api/szolgaltatasok/:id", (req, res) => {
  const rows = ask("SELECT * FROM szolgaltatas WHERE id = ?", [Number(req.params.id)]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Nincs ilyen szolgáltatás." });
  }
  res.json(rows[0]);
});

// A new service. The page sends { nev, ar, perc } as JSON.
router.post("/api/szolgaltatasok", (req, res) => {
  if (!req.body.nev || !req.body.ar || !req.body.perc) {
    return res.status(400).json({ error: "Add meg a nevet, az árat és a percet." });
  }
  // RETURNING * gives back the new row, with its new id.
  const rows = ask("INSERT INTO szolgaltatas (nev, ar, perc) VALUES (?, ?, ?) RETURNING *",
    [req.body.nev, req.body.ar, req.body.perc]);
  res.status(201).json(rows[0]);
});

// Delete one service, by its id.
router.delete("/api/szolgaltatasok/:id", (req, res) => {
  const id = Number(req.params.id);
  const rows = ask("SELECT * FROM szolgaltatas WHERE id = ?", [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Nincs ilyen szolgáltatás." });
  }
  // A service that still has bookings can't go: the bookings would point to nothing.
  const bookings = ask("SELECT id FROM foglalas WHERE szolgaltatas_id = ?", [id]);
  if (bookings.length > 0) {
    return res.status(400).json({ error: "Erre a szolgáltatásra van foglalás. Előbb azt töröld." });
  }
  ask("DELETE FROM szolgaltatas WHERE id = ?", [id]);
  res.json(rows[0]);
});

module.exports = router;
