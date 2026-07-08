function WorldCard({ title, description }) {
  return (
    <div className="world-card">

      <div className="world-placeholder">

        🌍

      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <button>

        Explore →

      </button>

    </div>
  );
}

export default WorldCard;