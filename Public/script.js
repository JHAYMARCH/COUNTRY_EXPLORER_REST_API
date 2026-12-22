let allCountries = [];
let filteredCountries = [];
let displayedCount = 12;
const countriesPerPage = 12;

function toArray(value) {
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') return Object.values(value);
    return [];
}

function normalizeCountryName(name) {
    if (typeof name === 'string' && name.trim()) return { common: name };
    return { common: name?.common || 'N/A', official: name?.official || '' };
}

function formatText(value, fallback = 'N/A') {
    if (Array.isArray(value)) return value.filter(Boolean).join(', ') || fallback;
    return typeof value === 'string' && value.trim() ? value : fallback;
}

function normalizeCountry(country) {
    const population = Number(country?.population);
    return {
        name: normalizeCountryName(country?.name),
        capital: formatText(country?.capital),
        region: formatText(country?.region),
        subregion: formatText(country?.subregion),
        population: Number.isFinite(population) ? population : 0,
        flags: country?.flags && typeof country.flags === 'object' ? country.flags : {},
        currencies: country?.currencies || {},
        languages: country?.languages || {}
    };
}

function countriesFromResponse(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.countries)) return payload.countries;
    throw new Error('Countries response did not contain an array.');
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await fetchData();
        setupEventListeners();
        // Apply any browser-restored filter values on first render.
        filterCountries();
    } catch (error) {
        console.error('Error initializing app:', error);
        document.getElementById('noResults').style.display = 'block';
        document.getElementById('noResults').textContent = 'Failed to load countries. Please try again later.';
    }
});

async function fetchData() {
    const response = await fetch('/countries');
    if (!response.ok) throw new Error(`Countries request failed with status ${response.status}`);
    allCountries = countriesFromResponse(await response.json()).map(normalizeCountry);
}

function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('input', filterCountries);
    document.getElementById('regionFilter').addEventListener('change', filterCountries);
    document.getElementById('populationInput').addEventListener('input', filterCountries);
    document.getElementById('showMoreBtn').addEventListener('click', () => {
        displayedCount += countriesPerPage;
        populateCountryCards();
        updatePaginationButtons();
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        displayedCount = 12;
        populateCountryCards();
        updatePaginationButtons();
    });
}

function filterCountries() {
    const search = document.getElementById('searchInput').value.trim().toLowerCase();
    const region = document.getElementById('regionFilter').value;
    const population = document.getElementById('populationInput').value.trim();
    displayedCount = 12;

    filteredCountries = allCountries.filter(country =>
        country.name.common.toLowerCase().includes(search) &&
        (!region || country.region === region) &&
        matchesPopulationFilter(country.population, population)
    );
    populateCountryCards();
    updateStats();
    updatePaginationButtons();
}

function parsePopulationValue(value) {
    const match = String(value).toLowerCase().match(/^(\d+(?:\.\d+)?)([kmb])?$/);
    if (!match) return null;

    const multiplier = { k: 1e3, m: 1e6, b: 1e9 };
    return Number(match[1]) * (multiplier[match[2]] || 1);
}

function matchesPopulationFilter(population, value) {
    if (!value) return true;
    const filter = value.toLowerCase().replace(/[ ,]/g, '');
    const range = filter.match(/^(.+)-(.+)$/);

    if (range) {
        const min = parsePopulationValue(range[1]);
        const max = parsePopulationValue(range[2]);
        return min !== null && max !== null ? population >= min && population <= max : true;
    }

    const comparison = filter.match(/^(>=|<=|>|<|=)?(.+)$/);
    if (!comparison) return true;

    const amount = parsePopulationValue(comparison[2]);
    if (amount === null) return true;

    switch (comparison[1] || '=') {
        case '>=': return population >= amount;
        case '<=': return population <= amount;
        case '>': return population > amount;
        case '<': return population < amount;
        default: return population === amount;
    }
}

function populateCountryCards() {
    const container = document.getElementById('country-cards-container');
    const noResults = document.getElementById('noResults');
    container.replaceChildren();
    if (!filteredCountries.length) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        noResults.textContent = 'No countries found.';
        return;
    }
    container.style.display = 'grid';
    noResults.style.display = 'none';

    const fragment = document.createDocumentFragment();
    filteredCountries.slice(0, displayedCount).forEach(country => {
        fragment.appendChild(createCountryCard(country));
    });
    container.appendChild(fragment);
}

function currencyNames(currencies) {
    return toArray(currencies).map(currency => typeof currency === 'string' ? currency : currency?.name || currency?.code).filter(Boolean);
}

function languageNames(languages) {
    return toArray(languages).map(language => typeof language === 'string' ? language : language?.name || language?.common || language?.official).filter(Boolean);
}

function createCountryCard(country) {
    const card = document.createElement('article');
    card.className = 'country-card';
    card.style.cursor = 'pointer';
    const flag = country.flags.png || country.flags.svg;
    const currency = currencyNames(country.currencies)[0] || 'N/A';

    const flagContainer = document.createElement('div');
    flagContainer.className = 'flag-container';
    if (flag) {
        const image = document.createElement('img');
        image.src = flag;
        image.alt = `${country.name.common} flag`;
        image.className = 'country-flag';
        image.setAttribute('loading', 'lazy');
        image.addEventListener('error', () => { image.replaceWith(Object.assign(document.createElement('div'), { className: 'flag-placeholder', textContent: '🌍' })); }, { once: true });
        flagContainer.appendChild(image);
    } else {
        flagContainer.textContent = '🌍';
        flagContainer.classList.add('flag-placeholder');
    }
    card.appendChild(flagContainer);

    const title = document.createElement('h2');
    title.textContent = country.name.common;
    card.appendChild(title);
    const content = document.createElement('div');
    content.className = 'country-card-content';
    [['Capital', country.capital], ['Region', country.region], ['Population', country.population ? country.population.toLocaleString() : 'N/A'], ['Currency', currency]].forEach(([label, value]) => {
        const row = document.createElement('div');
        row.className = 'country-info';
        const labelEl = document.createElement('span');
        labelEl.className = 'info-label';
        labelEl.textContent = label;
        const valueEl = document.createElement('span');
        valueEl.className = 'info-value';
        valueEl.textContent = value;
        row.append(labelEl, valueEl);
        content.appendChild(row);
    });
    card.appendChild(content);
    card.addEventListener('click', () => countryCardHandler(country));
    return card;
}

function countryCardHandler(country) {
    const params = new URLSearchParams({
        name: country.name.common,
        capital: country.capital,
        region: country.region,
        subregion: country.subregion,
        population: String(country.population),
        flag: country.flags.png || country.flags.svg || '',
        currencies: currencyNames(country.currencies).join(', ') || 'N/A',
        languages: languageNames(country.languages).join(', ') || 'N/A'
    });
    window.location.href = `detail.html?${params}`;
}

function updateStats() {
    document.getElementById('totalCountries').textContent = allCountries.length;
    document.getElementById('displayedCountries').textContent = filteredCountries.length;
}

function updatePaginationButtons() {
    document.getElementById('backBtn').style.display = displayedCount > 12 ? 'inline-block' : 'none';
    document.getElementById('showMoreBtn').style.display = displayedCount < filteredCountries.length ? 'inline-block' : 'none';
}
