import { useSelector, useDispatch } from "react-redux";
import { deletePost } from "../features/posts/postSlice";

function PostList() {
  const posts = useSelector((state) => state.posts.posts);

  const dispatch = useDispatch();

  return (
    <>
      <h2 className="section-title">Posts</h2>

      {posts.length === 0 ? (
        <p className="empty">No posts available.</p>
      ) : (
        posts.map((post) => (
          <div className="card" key={post.id}>
            <h3>{post.title}</h3>

            <p className="platform">
              <strong>Platform:</strong> {post.platform}
            </p>

            <button
              className="delete-btn"
              onClick={() => dispatch(deletePost(post.id))}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </>
  );
}

export default PostList;