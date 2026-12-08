-- The tables of Ollóka. Make them your own, then run: npm run reset

-- One row per service the salon offers.
CREATE TABLE szolgaltatas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nev TEXT NOT NULL,
  ar INTEGER NOT NULL,
  perc INTEGER NOT NULL
);

-- One row per booking. szolgaltatas_id says which service was booked.
CREATE TABLE foglalas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  szolgaltatas_id INTEGER NOT NULL,
  ugyfel_nev TEXT NOT NULL,
  kezdes TEXT NOT NULL,
  FOREIGN KEY (szolgaltatas_id) REFERENCES szolgaltatas (id)
);
