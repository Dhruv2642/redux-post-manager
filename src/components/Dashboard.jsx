import { useSelector } from "react-redux";
import {
  selectTotalPosts,
  selectPopularCount,
} from "../features/selectors";

export default function Dashboard() {

  const totalPosts = useSelector(selectTotalPosts);

  const popularPosts = useSelector(selectPopularCount);

  const totalLikes = useSelector(state =>
    state.posts.posts.reduce((sum, post) => sum + post.likes, 0)
  );

  return (

    <div className="dashboard">

      <h1>Postify Pro</h1>

      <p>
        Redux Toolkit Performance Dashboard
      </p>

      <div className="dashboard-stats">

        <span>
          <strong>{totalPosts}</strong> posts
        </span>

        <span>
          <strong>{popularPosts}</strong> popular
        </span>

        <span>
          <strong>{totalLikes}</strong> total likes
        </span>

      </div>

    </div>

  );

}