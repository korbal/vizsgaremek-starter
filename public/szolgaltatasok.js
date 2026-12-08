// Owner: Példa Zsófia. Feature: szolgáltatások.
// Her files: routes/szolgaltatasok.js, public/szolgaltatasok.html, public/szolgaltatasok.js
// This script fills the table, sends the form and deletes rows.

// Show every service in the table.
async function load() {
  const response = await fetch("/api/szolgaltatasok");
  const list = await response.json();
  const tbody = document.getElementById("rows");
  tbody.textContent = ""; // empty the table, then fill it again

  for (let i = 0; i < list.length; i++) {
    const row = document.createElement("tr");

    const cell1 = document.createElement("td");
    cell1.textContent = list[i].nev;
    row.appendChild(cell1);

    const cell2 = document.createElement("td");
    cell2.textContent = list[i].ar + " Ft";
    row.appendChild(cell2);

    const cell3 = document.createElement("td");
    cell3.textContent = list[i].perc + " perc";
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

// Send the form to the server as a new service.
async function add(event) {
  event.preventDefault(); // stay on this page, don't reload it
  const service = {
    nev: document.getElementById("nev").value,
    ar: Number(document.getElementById("ar").value),
    perc: Number(document.getElementById("perc").value)
  };
  const response = await fetch("/api/szolgaltatasok", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(service)
  });
  const answer = await response.json();
  // response.ok is true for 200 and 201, false for 400 and 404.
  if (!response.ok) {
    show(answer.error);
    return;
  }
  show("Mentve: " + answer.nev);
  document.getElementById("form").reset();
  load();
}

// Delete one service, then show the list again.
async function remove(id) {
  const response = await fetch("/api/szolgaltatasok/" + id, { method: "DELETE" });
  const answer = await response.json();
  if (!response.ok) {
    show(answer.error);
    return;
  }
  show("Törölve: " + answer.nev);
  load();
}

// Write a short message under the table.
function show(text) {
  document.getElementById("message").textContent = text;
}

document.getElementById("form").addEventListener("submit", add);
load();
