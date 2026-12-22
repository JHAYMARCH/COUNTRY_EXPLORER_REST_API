const fs = require("fs");
const path = require("path");
const vm = require("vm");

async function fetchCountries() {
  const code = fs.readFileSync(path.join(__dirname, "data.js"), "utf8");
  const sandbox = { data: [] };
  vm.runInNewContext(code, sandbox);
  return sandbox.data;
}

module.exports = { fetchCountries };
