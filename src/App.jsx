import AddPost from "./components/AddPost";
import PostList from "./components/PostList";

function App() {
  return (
    <div className="container">
      <h1 className="title">📋 Redux Toolkit Post Manager</h1>

      <AddPost />

      <hr className="divider" />

      <PostList />
    </div>
  );
}

export default App;