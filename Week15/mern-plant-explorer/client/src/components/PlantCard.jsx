export default function PlantCard({ plant, isFavorite, onToggleFavorite, onViewDetails }) {
  return (
    <article className="plant-card">
      <div className="plant-image">
        {plant.imageUrl
          ? <img src={plant.imageUrl} alt={plant.commonName} loading="lazy"
              onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.parentElement.classList.add("image-fallback"); }} />
          : <div className="image-fallback">🌿</div>}
        <span className="category-pill">{plant.category}</span>
        <button
          type="button"
          className={`favorite-button${isFavorite ? " active" : ""}`}
          aria-label={`${isFavorite ? "Remove" : "Add"} ${plant.commonName} ${isFavorite ? "from" : "to"} favorites`}
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="plant-content">
        <h3>{plant.commonName}</h3>
        <p className="scientific">{plant.scientificName}</p>
        <p className="description">{plant.description}</p>
        <div className="traits">
          <span>☀️ {plant.sunlight}</span>
          <span>💧 {plant.moisture}</span>
        </div>
        <button type="button" className="details-button" onClick={onViewDetails}>
          View details
        </button>
      </div>
    </article>
  );
}
