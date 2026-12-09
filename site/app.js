const services = [
  { name: "Employee Portal", status: "Operational", update: "Sign-in and navigation are working normally." },
  { name: "Payments API", status: "Degraded", update: "Payment confirmations may take longer than usual." },
  { name: "Notification Service", status: "Outage", update: "Email notifications are temporarily unavailable." }
];

function renderCounts() {
  const n = s => services.filter(x => x.status === s).length;
  document.getElementById("c-ok").textContent = n("Operational");
  document.getElementById("c-deg").textContent = n("Degraded");
  document.getElementById("c-out").textContent = n("Outage");
}

function renderList() {
  const f = document.getElementById("filter").value;
  const shown = services.filter(s => f === "all" || s.status === f);
  const body = document.getElementById("list");
  body.innerHTML = "";
  shown.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + s.name + "</td><td><span class='badge " + s.status + "'>" + s.status + "</span></td><td>" + s.update + "</td>";
    body.appendChild(tr);
  });
  document.getElementById("empty").hidden = shown.length !== 0;
}

document.getElementById("filter").addEventListener("change", renderList);

document.getElementById("incident-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const service = document.getElementById("service").value;
  const summary = document.getElementById("summary").value.trim();
  const sErr = document.getElementById("service-error");
  const mErr = document.getElementById("summary-error");
  const confirmBox = document.getElementById("confirm");
  sErr.textContent = "";
  mErr.textContent = "";
  confirmBox.textContent = "";
  let ok = true;
  if (!service) { sErr.textContent = "Please select a service."; ok = false; }
  if (summary.length < 10 || summary.length > 120) { mErr.textContent = "Summary must be 10 to 120 characters."; ok = false; }
  if (ok) { confirmBox.textContent = "Demo report accepted for " + service; }
});

renderCounts();
renderList();