import { useSelector } from "react-redux";
import { selectFilteredPosts } from "../features/selectors";
import PostCard from "./PostCard";

export default function PostList() {
  const posts = useSelector(selectFilteredPosts);

  return (
    <div>
      <h2>Posts</h2>

      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <div className="posts-container">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
            />
          ))}
        </div>
      )}
    </div>
  );
}