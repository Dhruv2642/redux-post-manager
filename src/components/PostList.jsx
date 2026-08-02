import { useSelector } from "react-redux";
import { selectFilteredPosts } from "../features/selectors";

import PostCard from "./PostCard";

export default function PostList() {

  const posts = useSelector(selectFilteredPosts);

  return (

    <section className="posts">

      {posts.length === 0 ? (

        <h2>No Posts Found</h2>

      ) : (

        posts.map((post) => (

          <PostCard
            key={post.id}
            post={post}
          />

        ))

      )}

    </section>

  );
}