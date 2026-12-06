"use strict";
// Bütün durum yalnız sayfa belleğindedir; ağ, kalıcı storage veya gerçek auth yoktur.
const byId = (id) => document.getElementById(id);
const on = (id, event, handler) => byId(id)?.addEventListener(event, handler);
const message = (id, text) => { byId(id).textContent = text; };
const syntheticEmail = (field) => {
  field.setCustomValidity("");
  if (!field.value.toLowerCase().endsWith(".example")) {
    field.setCustomValidity("Use an invented email address ending in .example.");
  }
  return field.reportValidity();
};
on("open-dialog", "click", () => byId("help-dialog").showModal());
on("close-dialog", "click", () => byId("help-dialog").close());
on("login-email", "input", () => byId("login-email").setCustomValidity(""));
on("login-form", "submit", (event) => {
  event.preventDefault();
  if (!syntheticEmail(byId("login-email"))) return;
  // Parola girdisi kopyalanmaz, saklanmaz, loglanmaz veya iletilmez; hemen temizlenir.
  byId("login-password").value = "";
  message("login-status", "Simulation complete. No credentials were transmitted.");
});
let wizardStep = 1;
const updateWizard = () => {
  [1, 2, 3].forEach((step) => { byId(`wizard-step-${step}`).hidden = step !== wizardStep; });
  byId("wizard-progress").value = wizardStep;
  message("wizard-label", `Step ${wizardStep} of 3`);
  byId("wizard-back").disabled = wizardStep === 1;
  byId("wizard-next").hidden = wizardStep === 3;
  byId("wizard-submit").hidden = wizardStep !== 3;
};
on("registration-email", "input", () => byId("registration-email").setCustomValidity(""));
on("wizard-next", "click", () => {
  if (wizardStep === 1 && (!byId("registration-name").reportValidity() || !syntheticEmail(byId("registration-email")))) return;
  if (wizardStep === 2 && !byId("registration-terms").checked) {
    message("registration-status", "Please confirm you are using synthetic test data.");
    return;
  }
  wizardStep = Math.min(3, wizardStep + 1);
  message("registration-status", "");
  message("registration-review", `Simulation role: ${byId("registration-role").selectedOptions[0].textContent}. Synthetic data confirmed.`);
  updateWizard();
});
on("wizard-back", "click", () => { wizardStep = Math.max(1, wizardStep - 1); updateWizard(); });
on("registration-form", "submit", (event) => {
  event.preventDefault();
  if (wizardStep !== 3) return;
  message("registration-status", "Registration simulation complete. No account was created.");
  byId("registration-name").value = "";
  byId("registration-email").value = "";
});
on("controls-form", "submit", (event) => {
  event.preventDefault();
  const engine = document.querySelector('input[name="engine"]:checked').value;
  message("controls-status", "Fixture validated successfully.");
  message("controls-summary", `Environment: ${byId("environment-select").value}\nEngine: ${engine}\nOptional checkpoint: ${byId("feature-toggle").checked ? "enabled" : "disabled"}`);
});
on("controls-form", "reset", () => { message("controls-status", "Waiting for a synthetic submission."); message("controls-summary", "No fixture submitted."); });
on("keyboard-input", "keydown", (event) => {
  if (event.key === "Enter") { event.preventDefault(); message("keyboard-status", "Enter received. Keyboard checkpoint passed."); }
});
const projects = [
  { id: "CP-101", name: "Aurora workspace", status: "passed", checks: 12 },
  { id: "CP-102", name: "Birch dashboard", status: "failed", checks: 8 },
  { id: "CP-103", name: "Cedar portal", status: "queued", checks: 6 },
  { id: "CP-104", name: "Delta studio", status: "passed", checks: 16 },
  { id: "CP-105", name: "Ember console", status: "failed", checks: 4 },
  { id: "CP-106", name: "Fern catalog", status: "queued", checks: 10 }
];
let ascending = true;
const renderProjects = () => {
  const body = byId("project-rows");
  if (!body) return;
  const query = byId("project-search").value.trim().toLowerCase();
  const status = byId("status-filter").value;
  const visible = projects.filter((row) => (status === "all" || row.status === status) && `${row.id} ${row.name}`.toLowerCase().includes(query)).sort((a, b) => ascending ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id));
  body.replaceChildren();
  visible.forEach((row) => {
    const tr = document.createElement("tr");
    tr.id = `row-${row.id.toLowerCase()}`;
    tr.dataset.testid = tr.id;
    [row.id, row.name, row.status, String(row.checks)].forEach((value, index) => {
      const td = document.createElement("td");
      if (index === 0) td.className = "row-code";
      if (index === 1) td.className = "row-name";
      if (index === 2) { const badge = document.createElement("span"); badge.className = `state ${value}`; badge.textContent = value; td.append(badge); } else td.textContent = value;
      tr.append(td);
    });
    body.append(tr);
  });
  message("results-count", `Showing ${visible.length} projects.`);
  byId("empty-state").hidden = visible.length !== 0;
};
on("project-search", "input", renderProjects);
on("status-filter", "change", renderProjects);
on("sort-projects", "click", () => { ascending = !ascending; renderProjects(); });
on("clear-filters", "click", () => { byId("project-search").value = ""; byId("status-filter").value = "all"; ascending = true; renderProjects(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && byId("project-search") && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) { event.preventDefault(); byId("project-search").focus(); }
});
renderProjects();
let delayTimer;
on("render-delayed", "click", () => {
  clearTimeout(delayTimer);
  byId("delayed-container").replaceChildren();
  delayTimer = setTimeout(() => {
    const element = document.createElement("span"); element.id = "delayed-result"; element.dataset.testid = "delayed-result"; element.textContent = "Ready for assertion"; byId("delayed-container").append(element);
  }, 1200);
});
let workTimer;
const stopWork = () => { clearInterval(workTimer); byId("start-work").disabled = false; byId("cancel-work").disabled = true; };
on("start-work", "click", () => {
  stopWork();
  const started = performance.now();
  byId("work-progress").value = 0; byId("start-work").disabled = true; byId("cancel-work").disabled = false;
  message("work-status", "Running safely. No external side effects.");
  workTimer = setInterval(() => {
    const percentage = Math.min(100, Math.floor((performance.now() - started) / 600));
    byId("work-progress").value = percentage;
    if (percentage === 100) { stopWork(); message("work-status", "Completed safely."); }
  }, 200);
});
on("cancel-work", "click", () => { stopWork(); message("work-status", "Cancelled safely."); });
on("reset-work", "click", () => { stopWork(); byId("work-progress").value = 0; message("work-status", "Idle. No work started."); });
window.addEventListener("pagehide", () => { clearTimeout(delayTimer); clearInterval(workTimer); });
