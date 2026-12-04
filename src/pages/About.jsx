export default function About() {
  return (
    <div className="page-container">
      <div className="card">
        <h1>About SkyCast Pro</h1>
        <p className="lead-text">
          SkyCast Pro is a modern, responsive meteorological dashboard engineered to deliver
          accurate, real-time atmospheric metrics with zero clutter.
        </p>
        <div className="about-grid">
          <div className="about-item">
            <h3>Live Data Feeds</h3>
            <p>
              Powered by the OpenWeatherMap REST API, fetching up-to-the-minute temperature,
              humidity, barometric pressure, and wind telemetry.
            </p>
          </div>
          <div className="about-item">
            <h3>Unit & Theme Precision</h3>
            <p>
              Instant switching between Metric (°C) and Imperial (°F) measurements alongside an
              adaptive Light/Dark interface designed for eye comfort.
            </p>
          </div>
          <div className="about-item">
            <h3>Modern Architecture</h3>
            <p>
              Built on React 19 and Vite with component-based modularity and client-side routing
              for instantaneous page transitions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}