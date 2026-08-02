import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [
    {
      id: 1,
      title: "Weekend Sale is Live",
      description: "Flat 30% off on all items this weekend only.",
      category: "Twitter/X",
      likes: 14,
      date: "12/01/2024",
    },
    {
      id: 2,
      title: "Now Hiring: Backend Engineer",
      description: "Join our team to help scale our infrastructure. Remote-friendly.",
      category: "LinkedIn",
      likes: 19,
      date: "09/01/2024",
    },
    {
      id: 3,
      title: "Behind the Scenes at Our Studio",
      description: "A look at how our design team turns sketches into shipped features.",
      category: "Instagram",
      likes: 27,
      date: "06/01/2024",
    },
    {
      id: 4,
      title: "Customer Success Story",
      description: "See how one business increased online sales after using our platform.",
      category: "Facebook",
      likes: 33,
      date: "04/01/2024",
    },
    {
      id: 5,
      title: "Product Update v2.1",
      description: "Performance improvements, bug fixes, and a refreshed user interface.",
      category: "Website",
      likes: 21,
      date: "02/01/2024",
    },
    {
      id: 6,
      title: "Happy New Year!",
      description: "Wishing everyone a successful and exciting year ahead.",
      category: "Instagram",
      likes: 42,
      date: "01/01/2024",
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