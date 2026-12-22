// Hands Facebook's answer to the Sakina Distributor app on this computer. The target is fixed, and
// nothing is stored or sent anywhere else.
const app = "http://localhost:47823/callback";
const passed = ["code", "state", "error", "error_code", "error_reason", "error_description"];

const given = new URLSearchParams(location.search);
const answer = new URLSearchParams();
for (const name of passed) {
  const value = given.get(name);
  if (value !== null) answer.set(name, value);
}
if (answer.has("code") || answer.has("error")) {
  // Keep the code out of the address bar and the browser's history for this page.
  history.replaceState(null, "", location.pathname);
  location.replace(`${app}?${answer}`);
}
