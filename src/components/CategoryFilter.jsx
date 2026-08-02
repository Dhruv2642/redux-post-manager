import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../features/postSlice";

export default function CategoryFilter() {

  const dispatch = useDispatch();

  const selected = useSelector(
    state => state.posts.selectedCategory
  );

  const categories = [
  "All",
  "Instagram",
  "Facebook",
  "LinkedIn",
  "Twitter/X",
  "Website",
];

  return (

    <div className="categories">

      {categories.map((category)=>(

        <button
          key={category}
          className={
            selected===category ? "active" : ""
          }
          onClick={()=>
            dispatch(setCategory(category))
          }
        >
          {category}
        </button>

      ))}

    </div>

  );
}