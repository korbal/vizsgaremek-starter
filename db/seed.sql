-- The starting data. npm run reset puts exactly this back.

INSERT INTO szolgaltatas (id, nev, ar, perc) VALUES
  (1, 'Férfi hajvágás', 4500, 30),
  (2, 'Gyerek hajvágás', 3500, 30),
  (3, 'Festés', 14000, 90),
  (4, 'Női hajvágás', 6500, 45);

INSERT INTO foglalas (id, szolgaltatas_id, ugyfel_nev, kezdes) VALUES
  (87, 1, 'Fekete László', '2026-11-26 16:00'),
  (88, 4, 'Kiss Anna', '2026-11-26 17:00'),
  (89, 3, 'Kiss Anna', '2026-12-10 09:00');
