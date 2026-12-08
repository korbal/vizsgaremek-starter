# Ollóka: kezdőcsomag a vizsgaremekhez

[In English](README.md)

## 1. Mi ez?

Egy apró, de teljes webalkalmazás egy kitalált fodrászszalonnak, az Ollókának. Listáz, hozzáad és töröl, két összekapcsolt táblája van (minden foglalás egy szolgáltatásra mutat), és telefonon is működik.

- Backend: Node.js és Express, REST API az `/api/...` címeken
- Adatbázis: SQLite, a `db/olloka.sqlite` fájlban
- Webes kliens: sima HTML, CSS és JavaScript a `public/` mappában

Ez egy alap, amiből elindulhattok: alakítsátok át a csapatotok alkalmazásává (lásd 4.).

## 2. Indítás

Az iskolában: töltsd le a repót (Code → Download ZIP, majd csomagold ki), vagy klónozd a `H:` meghajtóra. Nyisd meg a mappát VS Code-ban, nyiss egy terminált, és írd be:

```
node --watch server.js
```

Utána nyisd meg: http://localhost:3000. Nincs `npm install`: az Express már benne van a `node_modules` mappában.

Otthon: ugyanígy. Vagy a repó oldalán: Code → Codespaces → Create codespace, a terminálban futtasd ugyanezt a parancsot, és nyisd meg a 3000-es portot, amikor felajánlja.

- A szerver leállítása: Ctrl+C a terminálban.
- Vissza a kezdő adatokhoz: `npm run reset`
- Minden végpont ellenőrzése: `npm test` (az adatbázis egy eldobható másolatát használja, a te adataid biztonságban vannak)

## 3. A fájlok

| Fájl | Mi ez? |
|---|---|
| `server.js` | elindítja az alkalmazást, és betölti a `routes/` mappa összes fájlját (kész, ne módosítsd) |
| `db.js` | az `ask(sql, values)` lefuttatja az SQL-t, és minden módosítás után elmenti a fájlt (kész, ne módosítsd) |
| `db/schema.sql` | a táblák (`CREATE TABLE`) |
| `db/seed.sql` | a kezdő sorok (`INSERT`) |
| `db/reset.js` | `npm run reset`: a két `.sql` fájlból újraépíti az adatbázist |
| `db/olloka.sqlite` | az adatbázisfájl, az első indításkor jön létre (nincs a Gitben) |
| `routes/szolgaltatasok.js` | a szolgáltatások API-ja (felelős: Példa Zsófia) |
| `routes/foglalasok.js` | a foglalások API-ja (felelős: Minta Péter) |
| `public/index.html` | főoldal, minden funkcióra linkel |
| `public/style.css` | közös stílus, elsősorban telefonra |
| `public/szolgaltatasok.html` + `.js` | szolgáltatások oldal: lista, hozzáadás, törlés (Példa Zsófia) |
| `public/foglalasok.html` + `.js` | foglalások oldal: lista, hozzáadás, törlés (Minta Péter) |
| `tests/api.test.js` | `npm test`: néhány ellenőrzés végpontonként |
| `docs/screens/` | ide kerülnek a papírra rajzolt képernyőitek fotói |
| `lib/`, `node_modules/` | az SQLite (sql.js) és az Express, használatra készen |
| `AGENTS.md` | szabályok az AI-asszisztenseknek ebben a repóban |

Az API:

| Kérés | Válasz |
|---|---|
| `GET /api/szolgaltatasok` | az összes szolgáltatás |
| `GET /api/szolgaltatasok/3` | egy szolgáltatás, vagy 404 |
| `POST /api/szolgaltatasok`, törzs: `{ nev, ar, perc }` | 201 és az új sor, vagy 400, ha valami hiányzik |
| `DELETE /api/szolgaltatasok/3` | a törölt sor, 404, vagy 400, ha még van rá foglalás |
| `GET /api/foglalasok` | az összes foglalás, a szolgáltatás nevével (JOIN) |
| `POST /api/foglalasok`, törzs: `{ szolgaltatas_id, ugyfel_nev, kezdes }` | 201 és az új sor, vagy 400 |
| `DELETE /api/foglalasok/87` | a törölt sor, vagy 404 |

## 4. Legyen a tiétek

1. Válasszátok ki a két fő dolgotokat a `szolgaltatas` és a `foglalas` helyett (például `termek` és `rendeles`). A második egy `_id` végű oszloppal mutat az elsőre.
2. Írjátok át a `db/schema.sql` és a `db/seed.sql` fájlt, majd futtassátok: `npm run reset`. Ha egy `.sql` fájlban hiba van, a hibaüzenet megmondja, melyikben.
3. Másoljátok le egy funkció három fájlját, és nevezzétek át őket, például `routes/rendelesek.js`, `public/rendelesek.html`, `public/rendelesek.js`. A másolatokban írjátok át a táblát, az oszlopokat, az `/api/` címet és a magyar szövegeket, a fájlok elején pedig a felelős neve a tiéd legyen. Állítsátok le a szervert (Ctrl+C), és indítsátok el újra, hogy betöltse az új route-fájlt.
4. Tegyétek be az új oldal linkjét a `public/index.html`-be. Töröljétek az Ollóka fájljait, amelyekre már nincs szükség, és írjátok át a `tests/api.test.js`-t a saját címeitekre és oszlopaitokra.
5. Egy funkció, egy ember: minden funkciónak egy felelőse van, és csak ő módosítja a funkció három fájlját. A közös fájlokat (`index.html`, `style.css`, `schema.sql`, `seed.sql`) együtt módosítjátok. A papírra rajzolt képernyők fotóit tegyétek a `docs/screens/` mappába.

## 5. AI ezzel a repóval

Pontosan háromféle kérést használj:

- **Magyarázat:** „Magyarázd el a routes/foglalasok.js fájlt soronként, egyszerűen, magyarul.”
- **Átalakítás:** „Készíts másolatot a foglalasok funkcióról ehhez: `<az én dolgom>`, ezekkel az oszlopokkal: …”, vagy „Alakítsd át ezt a JSON-t INSERT sorokká a seed.sql-be.”
- **Javítás:** „Itt a hibaüzenet és a fájl. Mi a hiba? Csak a legkisebb javítást kérem.”

A szabály: az AI csak már működő kódot módosít, egyszerre csak egy változtatást. Ha elromlik, vond vissza. (Minden AI-változtatás előtt commitolj, így a visszavonás egy kattintás: Source Control → Discard Changes.)
