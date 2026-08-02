import "./../styles/app.css";

export default function AddPost() {
  return (

    <div className="add-post">

      <h2>Add New Post</h2>

      <input
        type="text"
        placeholder="Post Title"
      />

      <textarea
        placeholder="Write something..."
      ></textarea>

      <select>

        <option>React</option>

        <option>Redux</option>

        <option>JavaScript</option>

        <option>CSS</option>

      </select>

      <button>
        Publish Post
      </button>

    </div>

  );
}