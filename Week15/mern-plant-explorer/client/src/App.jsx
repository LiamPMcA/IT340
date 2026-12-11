import { useCallback, useEffect, useMemo, useState } from "react";
import AdminPage from "./components/AdminPage.jsx";
import PlantCard from "./components/PlantCard.jsx";

const API_URL = "http://localhost:5000/api/plants";
const initialFilters = { search: "", category: "", sunlight: "", moisture: "", sort: "name-asc" };

export default function App() {
  const [filters, setFilters] = useState(initialFilters);
  const [plants, setPlants] = useState([]);
  const [activeView, setActiveView] = useState("catalog");
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favoritePlantIds");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("favoritePlantIds", JSON.stringify(favorites));
  }, [favorites]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => { if (value) params.set(key, value); });
    return params.toString();
  }, [filters]);

  const loadPlants = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}?${queryString}`, { signal });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "The plant list could not be loaded.");
      setPlants(data.plants);
      return true;
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Unable to connect to the server.");
      }
      return false;
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [queryString]);

  useEffect(() => {
    const controller = new AbortController();
    loadPlants(controller.signal);
    return () => controller.abort();
  }, [loadPlants]);

  const update = (key, value) => setFilters(current => ({ ...current, [key]: value }));
  const clearFilters = () => {
    setFilters(initialFilters);
    setShowFavoritesOnly(false);
  };
  const toggleFavorite = (plantId) => {
    setFavorites(current =>
      current.includes(plantId)
        ? current.filter(id => id !== plantId)
        : [...current, plantId]
    );
  };
  const visiblePlants = showFavoritesOnly
    ? plants.filter(plant => favorites.includes(plant._id))
    : plants;
  const activeCount =
    Object.entries(filters).filter(([key, value]) => key !== "sort" && value).length +
    Number(showFavoritesOnly);
  const activeFilterCount = [filters.category, filters.sunlight, filters.moisture]
    .filter(Boolean).length;

  return (
    <main>
      <header className="hero">
        <nav className="topbar" aria-label="Main navigation">
          <span className="brand-mark">✿</span>
          <strong>FIELDNOTES</strong>
          <div className="topbar-actions">
            <button
              type="button"
              className={`topbar-link${activeView === "catalog" ? " active" : ""}`}
              aria-current={activeView === "catalog" ? "page" : undefined}
              onClick={() => setActiveView("catalog")}
            >
              Explore
            </button>
            <button
              type="button"
              className={`topbar-link${activeView === "admin" ? " active" : ""}`}
              aria-current={activeView === "admin" ? "page" : undefined}
              onClick={() => {
                setSelectedPlant(null);
                setActiveView("admin");
              }}
            >
              Admin
            </button>
          </div>
          <span className="nav-label">NATIVE PLANT LIBRARY</span>
        </nav>
        {activeView === "admin" ? (
          <div className="hero-copy">
            <p className="eyebrow">CATALOG MANAGEMENT</p>
            <h1>Manage the<br/><em>plant library.</em></h1>
            <p className="hero-subtitle">A preview of the plant administration workspace.</p>
          </div>
        ) : (
          <div className="hero-copy">
            <p className="eyebrow">GROW LOCAL · SUPPORT WILDLIFE</p>
            <h1>Find the right plant<br/><em>for your place.</em></h1>
            <p className="hero-subtitle">Explore native plants and discover what thrives in your garden.</p>
            <div className="hero-stat"><strong>PLANT EXPLORER</strong><span>Search · Filter · Discover</span></div>
          </div>
        )}
        <div className="hero-decoration" aria-hidden="true">✳</div>
      </header>

      {activeView === "admin" ? <AdminPage onPlantsChanged={() => loadPlants()} /> : <section className="library">
        <div className="section-heading">
          <div><p className="eyebrow dark">THE COLLECTION</p><h2>Explore the plants</h2></div>
          <p className="collection-note">A small starter collection of native favorites.</p>
        </div>

        <section className="filter-panel" aria-label="Plant search and filters">
          <div className="search-row">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input value={filters.search} onChange={e => update("search", e.target.value)} placeholder="Search common name, scientific name, or description…" />
            </label>
            <label className="sort-control"><span>SORT BY</span>
              <select value={filters.sort} onChange={e => update("sort", e.target.value)}>
                <option value="name-asc">Name: A–Z</option>
                <option value="name-desc">Name: Z–A</option>
                <option value="newest">Recently added</option>
              </select>
            </label>
          </div>
          <div className="filter-row">
            <button
              type="button"
              className="mobile-filter-toggle"
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-plant-filters"
              onClick={() => setMobileFiltersOpen(open => !open)}
            >
              Filters ({activeFilterCount})
            </button>
            <div
              id="mobile-plant-filters"
              className={`filter-options${mobileFiltersOpen ? " open" : ""}`}
            >
              <label>PLANT TYPE
                <select value={filters.category} onChange={e => update("category", e.target.value)}>
                  <option value="">All types</option><option>Perennial</option><option>Shrub</option><option>Tree</option><option>Grass</option><option>Fern</option>
                </select>
              </label>
              <label>SUNLIGHT
                <select value={filters.sunlight} onChange={e => update("sunlight", e.target.value)}>
                  <option value="">Any sunlight</option><option>Full Sun</option><option>Part Shade</option><option>Shade</option>
                </select>
              </label>
              <label>MOISTURE
                <select value={filters.moisture} onChange={e => update("moisture", e.target.value)}>
                  <option value="">Any moisture</option><option>Dry</option><option>Average</option><option>Moist</option>
                </select>
              </label>
            </div>
            <button
              type="button"
              className={`favorites-toggle${showFavoritesOnly ? " active" : ""}`}
              aria-pressed={showFavoritesOnly}
              onClick={() => setShowFavoritesOnly(current => !current)}
            >
              ♥ Favorites ({favorites.length})
            </button>
            <button type="button" className="clear-button" onClick={clearFilters}>Reset filters ↺</button>
          </div>
          <div className="results-line"><span>{loading ? "Searching the collection…" : `${visiblePlants.length} ${visiblePlants.length === 1 ? "plant" : "plants"} found`}</span><span>{activeCount ? `${activeCount} filter${activeCount > 1 ? "s" : ""} active` : "Showing all plants"}</span></div>
        </section>

        {selectedPlant ? (
          <article className="plant-detail" aria-labelledby="plant-detail-title">
            <button type="button" className="back-button" onClick={() => setSelectedPlant(null)}>
              ← Back to plants
            </button>
            <div className="plant-detail-layout">
              <div className="plant-detail-image">
                {selectedPlant.imageUrl
                  ? <img src={selectedPlant.imageUrl} alt={selectedPlant.commonName} />
                  : <span aria-hidden="true">🌿</span>}
              </div>
              <div className="plant-detail-content">
                <p className="eyebrow dark">{selectedPlant.category}</p>
                <h2 id="plant-detail-title">{selectedPlant.commonName}</h2>
                <p className="scientific">{selectedPlant.scientificName}</p>
                <p className="detail-description">{selectedPlant.description}</p>
                <dl className="detail-facts">
                  <div>
                    <dt>Mature size</dt>
                    <dd>{selectedPlant.matureSize || "Not specified"}</dd>
                  </div>
                  <div>
                    <dt>Bloom season</dt>
                    <dd>{selectedPlant.bloomSeason?.length
                      ? selectedPlant.bloomSeason.join(", ")
                      : selectedPlant.category === "Fern" ? "Does not flower" : "Not specified"}</dd>
                  </div>
                  <div>
                    <dt>Native range</dt>
                    <dd>{selectedPlant.nativeRange || "Not specified"}</dd>
                  </div>
                  <div className="wildlife-fact">
                    <dt>Wildlife benefits</dt>
                    <dd>
                      {selectedPlant.wildlifeBenefits?.length
                        ? <ul>{selectedPlant.wildlifeBenefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
                        : "Not specified"}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        ) : error ? (
          <div className="error-message" role="alert"><strong>Unable to load plants.</strong> {error} <button onClick={() => setFilters(f => ({...f}))}>Try again</button></div>
        ) : loading ? (
          <div className="loading-state"><div className="spinner"></div><p>Gathering the green things…</p></div>
        ) : visiblePlants.length === 0 ? (
          <div className="empty-state"><span>☘</span><h3>{showFavoritesOnly ? "No favorite plants match those choices." : "No plants match those choices."}</h3><p>Try changing a search term or clearing one of the filters.</p><button onClick={clearFilters}>Clear all filters</button></div>
        ) : (
          <div className="plant-grid">{visiblePlants.map(plant => (
            <PlantCard
              key={plant._id}
              plant={plant}
              isFavorite={favorites.includes(plant._id)}
              onToggleFavorite={() => toggleFavorite(plant._id)}
              onViewDetails={() => setSelectedPlant(plant)}
            />
          ))}</div>
        )}
      </section>}
      <footer><span>FIELDNOTES / NATIVE PLANT LIBRARY</span><span>Made for curious growers.</span></footer>
    </main>
  );
}
