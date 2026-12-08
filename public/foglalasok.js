// Owner: Minta Péter. Feature: foglalások.
// His files: routes/foglalasok.js, public/foglalasok.html, public/foglalasok.js
// This script fills the table and the <select>, sends the form and deletes rows.

// Show every booking in the table.
async function load() {
  const response = await fetch("/api/foglalasok");
  const list = await response.json();
  const tbody = document.getElementById("rows");
  tbody.textContent = ""; // empty the table, then fill it again

  for (let i = 0; i < list.length; i++) {
    const row = document.createElement("tr");

    const cell1 = document.createElement("td");
    cell1.textContent = list[i].kezdes;
    row.appendChild(cell1);

    const cell2 = document.createElement("td");
    cell2.textContent = list[i].ugyfel_nev;
    row.appendChild(cell2);

    const cell3 = document.createElement("td");
    cell3.textContent = list[i].szolgaltatas_nev; // the JOIN in the route added this
    row.appendChild(cell3);

    // The delete button remembers the id of its own row.
    const cell4 = document.createElement("td");
    const button = document.createElement("button");
    button.textContent = "Törlés";
    const id = list[i].id;
    button.addEventListener("click", () => remove(id));
    cell4.appendChild(button);
    row.appendChild(cell4);

    tbody.appendChild(row);
  }
}

// Fill the <select> with the services, one <option> each.
async function loadServices() {
  const response = await fetch("/api/szolgaltatasok");
  const list = await response.json();
  const select = document.getElementById("szolgaltatas_id");

  for (let i = 0; i < list.length; i++) {
    const option = document.createElement("option");
    option.value = list[i].id; // the server gets the id
    option.textContent = list[i].nev + " (" + list[i].ar + " Ft)"; // the user sees the name
    select.appendChild(option);
  }
}

// Send the form to the server as a new booking.
async function add(event) {
  event.preventDefault(); // stay on this page, don't reload it
  const booking = {
    szolgaltatas_id: Number(document.getElementById("szolgaltatas_id").value),
    ugyfel_nev: document.getElementById("ugyfel_nev").value,
    // The time box gives "2026-12-10T09:00", the table keeps "2026-12-10 09:00".
    kezdes: document.getElementById("kezdes").value.replace("T", " ")
  };
  const response = await fetch("/api/foglalasok", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking)
  });
  const answer = await response.json();
  // response.ok is true for 200 and 201, false for 400 and 404.
  if (!response.ok) {
    show(answer.error);
    return;
  }
  show("Lefoglalva: " + answer.ugyfel_nev + ", " + answer.kezdes);
  document.getElementById("form").reset();
  load();
}

// Delete one booking, then show the list again.
async function remove(id) {
  const response = await fetch("/api/foglalasok/" + id, { method: "DELETE" });
  const answer = await response.json();
  if (!response.ok) {
    show(answer.error);
    return;
  }
  show("Törölve: " + answer.ugyfel_nev + ", " + answer.kezdes);
  load();
}

// Write a short message under the table.
function show(text) {
  document.getElementById("message").textContent = text;
}

document.getElementById("form").addEventListener("submit", add);
load();
loadServices();
