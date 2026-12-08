// Owner: Minta Péter. Feature: foglalások (the bookings of the salon).
// His files: routes/foglalasok.js, public/foglalasok.html, public/foglalasok.js
// The routes of the foglalas table. server.js loads this file by itself.
const express = require("express");
const ask = require("../db");
const router = express.Router();

// Every booking, earliest first. The JOIN adds the name of the booked service.
// The backticks ` ` let the SQL go over several lines.
router.get("/api/foglalasok", (req, res) => {
  const rows = ask(`
    SELECT foglalas.*, szolgaltatas.nev AS szolgaltatas_nev
    FROM foglalas
    JOIN szolgaltatas ON foglalas.szolgaltatas_id = szolgaltatas.id
    ORDER BY foglalas.kezdes`);
  res.json(rows);
});

// A new booking. The page sends { szolgaltatas_id, ugyfel_nev, kezdes } as JSON.
router.post("/api/foglalasok", (req, res) => {
  if (!req.body.szolgaltatas_id || !req.body.ugyfel_nev || !req.body.kezdes) {
    return res.status(400).json({ error: "Add meg a szolgáltatást, a nevet és az időpontot." });
  }
  // The booked service must exist.
  const services = ask("SELECT id FROM szolgaltatas WHERE id = ?", [Number(req.body.szolgaltatas_id)]);
  if (services.length === 0) {
    return res.status(400).json({ error: "Nincs ilyen szolgáltatás." });
  }
  // RETURNING * gives back the new row, with its new id.
  const rows = ask("INSERT INTO foglalas (szolgaltatas_id, ugyfel_nev, kezdes) VALUES (?, ?, ?) RETURNING *",
    [Number(req.body.szolgaltatas_id), req.body.ugyfel_nev, req.body.kezdes]);
  res.status(201).json(rows[0]);
});

// Delete one booking, by its id.
router.delete("/api/foglalasok/:id", (req, res) => {
  const id = Number(req.params.id);
  const rows = ask("SELECT * FROM foglalas WHERE id = ?", [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "Nincs ilyen foglalás." });
  }
  ask("DELETE FROM foglalas WHERE id = ?", [id]);
  res.json(rows[0]);
});

module.exports = router;
