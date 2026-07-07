// ============================================
// KOSKI HOMES — interactivity
// Renders property cards, handles search/filter,
// favorites, advanced fields, mobile nav, contact form.
// ============================================

const PROPERTIES = [
  {
    id: 1, mode: "rent", type: "2 BEDROOM",
    address: "NEAR FASHION WORLD-LUCKYSUMMER, Nairobi",
    beds: 2, built: 2021, 
     price: 17000, unit: "/mo",
    featured: true,
    image: "C:\\Users\\Edward Wairimu\\Downloads\\files (6)\\20260616_102215.jpg"
  },
  {
    id: 2, mode: "rent", type: "1 BEDROOM",
    address: "NEAR NAIVAS-LUCKYSUMMER, Nairobi",
    beds: 1, built: 2019, status: "Serviced",
    price: 14000, unit: "/mo",
    featured: true,
    image:"C:\\Users\\Edward Wairimu\\Downloads\\files (6)\\20260616_102611.jpg"
  },
  {
    id: 3, mode: "rent", type: "BEDSITTER",
    address: "NEAR SDA CHURCH-LUCKYSUMMER, Nairobi",
    built: 2018, status: "Serviced",
     price: 7000, unit: "/mo",
    featured: true,
    image: "C:\\Users\\Edward Wairimu\\Downloads\\files (6)\\20260616_104605.jpg"
  },
  {
    id: 4, mode: "buy", type: "Maisonette",
    address: "Crescent Lane, Karen, Nairobi",
    beds: 5, built: 2016, status: "Gated",
    oldPrice: 0, price: 24500000, unit: "",
    featured: false,
  },
  {
    id: 5, mode: "rent", type: "Bungalow",
    address: "Moi South Lake Road, Naivasha",
    beds: 3, built: 2014, status: "Lakeview",
    oldPrice: 60000, price: 48000, unit: "/mo",
    featured: false,
  },
  {
    id: 6, mode: "rent", type: "Apartment",
    address: "Mombasa Road, South B, Nairobi",
    beds: 2, built: 2022, status: "Unfurnished",
    oldPrice: 0, price: 38000, unit: "/mo",
    featured: false,
  },
  {
    id: 7, mode: "buy", type: "Apartment",
    address: "Westlands Road, Westlands, Nairobi",
    beds: 3, built: 2020, status: "Virtual tour",
    oldPrice: 16500000, price: 14200000, unit: "",
    featured: false,
  },
  {
    id: 8, mode: "rent", type: "Villa",
    address: "Tiwi Beach, Diani, Kwale",
    beds: 4, built: 2017, status: "Sublet",
    oldPrice: 0, price: 95000, unit: "/mo",
    featured: false,
  },
  {
    id: 9, mode: "buy", type: "Bungalow",
    address: "Mai Mahiu Road, Naivasha",
    beds: 3, built: 2015, status: "Served",
    oldPrice: 9800000, price: 8400000, unit: "",
    featured: false,
  },
];

const state = {
  mode: "buy",
  query: "",
  type: "",
  minPrice: null,
  maxPrice: null,
  beds: "",
  saved: new Set(),
};

const grid = document.getElementById("listingsGrid");
const emptyState = document.getElementById("emptyState");
const resultsHeading = document.getElementById("resultsHeading");
const resultsCount = document.getElementById("resultsCount");
const savedCountEl = document.getElementById("savedCount");

function formatKES(n) {
  if (!n) return "";
  return "KSh " + n.toLocaleString("en-KE");
}

function cardTemplate(p) {
  const tags = [];
  if (p.featured) tags.push(`<span class="tag tag-featured">Featured</span>`);
  tags.push(p.mode === "rent"
    ? `<span class="tag tag-rent">Rent</span>`
    : `<span class="tag tag-sale">Sale</span>`);

  const isSaved = state.saved.has(p.id);

  return `
    <article class="property-card" data-id="${p.id}">
      <div class="card-media">
       <img src="${p.image}" alt="Property image" class="card-image">
        <div class="card-tags">${tags.join("")}</div>
        <button class="card-fav ${isSaved ? "saved" : ""}" aria-label="Save property" data-id="${p.id}">
          <svg viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
          </svg>
        </button>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-7h6v7"/>
        </svg>
      </div>
      <div class="card-body">
        <p class="card-address">${p.address}</p>
        <div class="card-meta">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
            ${p.type}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v11M21 7v11M3 11h18"/></svg>
            ${p.beds} Bed${p.beds > 1 ? "s" : ""}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18"/></svg>
            ${p.built}
          </span>
        </div>
      </div>
      <div class="price-stub">
        <div>
          ${p.oldPrice ? `<span class="price-old">${formatKES(p.oldPrice)}</span>` : ""}
          <span class="price-now">${formatKES(p.price)}</span>
          <span class="price-unit">${p.unit}</span>
        </div>
        <span class="price-view" aria-label="Preview">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>
        </span>
      </div>
    </article>
  `;
}

function applyFilters() {
  return PROPERTIES.filter(p => {
    if (p.mode !== state.mode) return false;
    if (state.type && p.type !== state.type) return false;
    if (state.beds && p.beds < Number(state.beds)) return false;
    if (state.minPrice != null && p.price < state.minPrice) return false;
    if (state.maxPrice != null && p.price > state.maxPrice) return false;
    if (state.query) {
      const q = state.query.toLowerCase();
      const haystack = `${p.address} ${p.type} ${p.status}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function render() {
  const results = applyFilters();

  grid.innerHTML = results.map(cardTemplate).join("");
  emptyState.hidden = results.length > 0;

  const hasActiveFilters = state.query || state.type || state.minPrice != null || state.maxPrice != null || state.beds;
  resultsHeading.textContent = hasActiveFilters ? "Search Results" : "Featured Properties";
  resultsCount.textContent = `${results.length} home${results.length === 1 ? "" : "s"} ${state.mode === "rent" ? "for rent" : "for sale"}`;

  savedCountEl.textContent = state.saved.size;
}

// Tabs (Buy / Rent)
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.mode = btn.dataset.mode;
    render();
  });
});

// Search input + button
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
function runSearch() {
  state.query = searchInput.value.trim();
  render();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth", block: "start" });
}
searchBtn.addEventListener("click", runSearch);
searchInput.addEventListener("keydown", e => { if (e.key === "Enter") runSearch(); });

// Type select
document.getElementById("typeSelect").addEventListener("change", e => {
  state.type = e.target.value;
  render();
});

// Advanced toggle
const advancedToggle = document.getElementById("advancedToggle");
const advancedFields = document.getElementById("advancedFields");
advancedToggle.addEventListener("click", () => {
  const isHidden = advancedFields.hidden;
  advancedFields.hidden = !isHidden;
  advancedToggle.classList.toggle("open", isHidden);
});

document.getElementById("minPrice").addEventListener("input", e => {
  state.minPrice = e.target.value ? Number(e.target.value) : null;
  render();
});
document.getElementById("maxPrice").addEventListener("input", e => {
  state.maxPrice = e.target.value ? Number(e.target.value) : null;
  render();
});
document.getElementById("bedsSelect").addEventListener("change", e => {
  state.beds = e.target.value;
  render();
});

// Favorite toggling (event delegation since cards re-render)
grid.addEventListener("click", e => {
  const favBtn = e.target.closest(".card-fav");
  if (!favBtn) return;
  const id = Number(favBtn.dataset.id);
  if (state.saved.has(id)) {
    state.saved.delete(id);
  } else {
    state.saved.add(id);
  }
  render();
});

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("mobile-open");
});

// Contact form (front-end only demo — no backend wired up)
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
contactForm.addEventListener("submit", e => {
  e.preventDefault();
  formNote.hidden = false;
  contactForm.reset();
});

// Initial render
render();
