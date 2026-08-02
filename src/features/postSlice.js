import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [
    {
      id: 1,
      title: "Redux Toolkit",
      description: "Simplify Redux development with Redux Toolkit.",
      likes: 32,
      category: "Redux",
    },
    {
      id: 2,
      title: "React Hooks",
      description: "Learn useState and useEffect with practical examples.",
      likes: 18,
      category: "React",
    },
    {
      id: 3,
      title: "Memoized Selectors",
      description: "Improve performance using createSelector().",
      likes: 28,
      category: "Redux",
    },
  ],
  searchTerm: "",
  selectedCategory: "All",
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.posts.unshift(action.payload);
    },

    deletePost: (state, action) => {
      state.posts = state.posts.filter(
        (post) => post.id !== action.payload
      );
    },

    likePost: (state, action) => {
      const post = state.posts.find(
        (post) => post.id === action.payload
      );

      if (post) {
        post.likes += 1;
      }
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
});

export const {
  addPost,
  deletePost,
  likePost,
  setSearchTerm,
  setCategory,
} = postsSlice.actions;

export default postsSlice.reducer;