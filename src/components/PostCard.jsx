import React from "react";
import { useDispatch } from "react-redux";

import {
  likePost,
  deletePost,
} from "../features/postSlice";

const PostCard = React.memo(({ post }) => {

  const dispatch = useDispatch();

  console.log("Rendering:", post.title);

  return (

    <div className="post-card">

      <h2>{post.title}</h2>

      <p>{post.description}</p>

      <div className="post-footer">

        <span>❤️ {post.likes}</span>

        <span>{post.category}</span>

      </div>

      <div className="actions">

        <button
          onClick={() =>
            dispatch(likePost(post.id))
          }
        >
          ❤️ Like
        </button>

        <button
          onClick={() =>
            dispatch(deletePost(post.id))
          }
        >
          🗑 Delete
        </button>

      </div>

    </div>

  );
});

export default PostCard;