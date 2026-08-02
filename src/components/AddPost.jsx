import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../features/posts/postSlice";

function AddPost() {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (title.trim() === "" || platform.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addPost({
        id: Date.now(),
        title,
        platform,
      })
    );

    setTitle("");
    setPlatform("");
  };

  return (
    <>
      <h2 className="section-title">Create New Post</h2>

      <input
        className="input"
        type="text"
        placeholder="Enter Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="input"
        type="text"
        placeholder="Enter Platform"
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      />

      <button className="btn" onClick={handleSubmit}>
        Add Post
      </button>
    </>
  );
}

export default AddPost;