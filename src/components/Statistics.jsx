import "./../styles/app.css";

export default function Statistics() {

  return (

    <section className="statistics">

      <h2>Statistics</h2>

      <div className="stats-grid">

        <div className="stat-card">
          <h3>Total Posts</h3>
          <p>12</p>
        </div>

        <div className="stat-card">
          <h3>Popular Posts</h3>
          <p>3</p>
        </div>

        <div className="stat-card">
          <h3>Redux Posts</h3>
          <p>5</p>
        </div>

        <div className="stat-card">
          <h3>Average Likes</h3>
          <p>27</p>
        </div>

      </div>

    </section>

  );
}