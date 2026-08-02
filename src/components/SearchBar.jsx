import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/postSlice";

export default function SearchBar() {

  const dispatch = useDispatch();

  const search = useSelector(
    state => state.posts.searchTerm
  );

  return (

    <div className="search-bar">

      <input
        type="text"
        placeholder="Search Posts..."
        value={search}
        onChange={(e)=>
          dispatch(setSearchTerm(e.target.value))
        }
      />

    </div>

  );
}