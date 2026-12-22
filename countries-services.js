const apiUrl =
  "https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,languages,region,subregion,population";

async function fetchCountries() {
  const res = await fetch(apiUrl, { redirect: "follow" });
  if (!res.ok) {
    throw new Error(`REST Countries API failed with status ${res.status}`);
  }
  return res.json();
}

module.exports = { fetchCountries };
