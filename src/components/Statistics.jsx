import { useSelector } from "react-redux";
import {
  selectTotalPosts,
  selectReduxCount,
  selectPopularCount,
} from "../features/selectors";

export default function Statistics() {
  const total = useSelector(selectTotalPosts);
  const redux = useSelector(selectReduxCount);
  const popular = useSelector(selectPopularCount);

  return (
    <div className="statistics">

      <h2>Statistics</h2>

      <table>

        <tbody>

          <tr>
            <td>Total Posts</td>
            <td>{total}</td>
          </tr>

          <tr>
            <td>Redux Posts</td>
            <td>{redux}</td>
          </tr>

          <tr>
            <td>Popular Posts</td>
            <td>{popular}</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}