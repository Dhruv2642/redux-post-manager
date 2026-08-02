import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../features/postSlice";

export default function AddPost() {

  const dispatch = useDispatch();

  const [title,setTitle] = useState("");

  const [description,setDescription] = useState("");

  const [category, setCategory] = useState("Instagram");

  const handleSubmit = () => {

    if(!title || !description){

      alert("Please fill all fields");

      return;
    }

    dispatch(

      addPost({

        id:Date.now(),

        title,

        description,

        category,

        likes:0

      })

    );

    setTitle("");

    setDescription("");

    setCategory("React");

  };

  return(

    <div className="add-post">

      <h2>Add New Post</h2>

      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option>Instagram</option>
  <option>Facebook</option>
  <option>LinkedIn</option>
  <option>Twitter/X</option>
  <option>Website</option>
</select>

      <button onClick={handleSubmit}>

        Publish

      </button>

    </div>

  );

}