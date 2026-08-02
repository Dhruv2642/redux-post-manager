import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/postSlice";

export default function SearchBar() {

  const dispatch = useDispatch();

  const search = useSelector(
    (state) => state.posts.searchTerm
  );

  return (

    <div className="search-section">

      <input
        type="text"
        value={search}
        placeholder="🔍 Search Posts..."
        onChange={(e) =>
          dispatch(setSearchTerm(e.target.value))
        }
      />

    </div>

  );
}