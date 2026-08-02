import React from "react";
import { useDispatch } from "react-redux";
import { likePost, deletePost } from "../features/postSlice";

const PostCard = React.memo(({ post }) => {
  const dispatch = useDispatch();

  return (
    <div className="post-card">
      <h3>{post.title}</h3>

      <p>{post.description}</p>

      <div className="post-info">
        <span>
          <strong>Category:</strong> {post.category}
        </span>

        <span>
          <strong>Likes:</strong> {post.likes}
        </span>
      </div>

      <div className="post-actions">
        <button
          className="like-btn"
          onClick={() => dispatch(likePost(post.id))}
        >
          Like
        </button>

        <button
          className="delete-btn"
          onClick={() => dispatch(deletePost(post.id))}
        >
          Delete
        </button>
      </div>
    </div>
  );
});

export default PostCard;