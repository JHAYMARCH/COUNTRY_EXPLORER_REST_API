const fs = require("fs");
const path = require("path");
const vm = require("vm");

let cachedCountries = null;

function getCountriesFromSandbox(sandbox) {
  const exported = sandbox.module.exports;
  const candidates = [
    exported,
    exported && exported.data,
    sandbox.data,
  ];

  const countries = candidates.find(Array.isArray);
  if (!countries) {
    throw new Error(
      "data.js must expose an array via module.exports, module.exports.data, or data"
    );
  }

  return countries;
}

async function loadCountries() {
  if (cachedCountries) return cachedCountries;

  const code = fs.readFileSync(path.join(__dirname, "data.js"), "utf8");
  const sandbox = {
    data: undefined,
    module: { exports: {} },
  };
  sandbox.exports = sandbox.module.exports;

  vm.runInNewContext(code, sandbox, { filename: "data.js" });
  cachedCountries = getCountriesFromSandbox(sandbox);
  return cachedCountries;
}

async function fetchCountries() {
  return await loadCountries();
}

module.exports = { fetchCountries };
