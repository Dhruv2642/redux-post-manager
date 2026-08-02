import { useSelector } from "react-redux";
import {
  selectTotalPosts,
  selectReduxCount,
  selectPopularCount,
  selectAverageLikes,
} from "../features/selectors";

import "./../styles/app.css";

export default function Dashboard() {
  const totalPosts = useSelector(selectTotalPosts);
  const reduxPosts = useSelector(selectReduxCount);
  const popularPosts = useSelector(selectPopularCount);
  const averageLikes = useSelector(selectAverageLikes);

  return (
    <section className="dashboard">

      <h1>🚀 Postify Pro</h1>

      <p>
        Modern Redux Performance Dashboard
      </p>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Posts</h3>
          <h2>{totalPosts}</h2>
        </div>

        <div className="card">
          <h3>Redux Posts</h3>
          <h2>{reduxPosts}</h2>
        </div>

        <div className="card">
          <h3>Popular Posts</h3>
          <h2>{popularPosts}</h2>
        </div>

        <div className="card">
          <h3>Average Likes</h3>
          <h2>{averageLikes}</h2>
        </div>

      </div>

    </section>
  );
}