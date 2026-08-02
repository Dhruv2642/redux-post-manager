import { createSelector } from "reselect";

// Base Selectors
const selectPosts = (state) => state.posts.posts;
const selectSearchTerm = (state) => state.posts.searchTerm;
const selectCategory = (state) => state.posts.selectedCategory;

// All Posts
export const selectAllPosts = createSelector(
  [selectPosts],
  (posts) => {
    console.log("Fetching all posts...");
    return posts;
  }
);

// Popular Posts (Likes >= 20)
export const selectPopularPosts = createSelector(
  [selectPosts],
  (posts) => {
    console.log("Calculating popular posts...");
    return posts.filter((post) => post.likes >= 20);
  }
);

// Redux Category Posts
export const selectReduxPosts = createSelector(
  [selectPosts],
  (posts) => {
    console.log("Filtering Redux posts...");
    return posts.filter((post) => post.category === "Redux");
  }
);

// Search Posts
export const selectSearchedPosts = createSelector(
  [selectPosts, selectSearchTerm],
  (posts, searchTerm) => {
    console.log("Searching posts...");

    if (!searchTerm.trim()) return posts;

    return posts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
);

// Category Filter
export const selectFilteredPosts = createSelector(
  [selectSearchedPosts, selectCategory],
  (posts, category) => {
    console.log("Filtering by category...");

    if (category === "All") return posts;

    return posts.filter((post) => post.category === category);
  }
);

// Total Posts
export const selectTotalPosts = createSelector(
  [selectPosts],
  (posts) => posts.length
);

// Total Redux Posts
export const selectReduxCount = createSelector(
  [selectReduxPosts],
  (posts) => posts.length
);

// Total Popular Posts
export const selectPopularCount = createSelector(
  [selectPopularPosts],
  (posts) => posts.length
);

// Average Likes
export const selectAverageLikes = createSelector(
  [selectPosts],
  (posts) => {
    if (posts.length === 0) return 0;

    const totalLikes = posts.reduce(
      (sum, post) => sum + post.likes,
      0
    );

    return Math.round(totalLikes / posts.length);
  }
);