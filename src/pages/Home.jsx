import { useState } from "react";
import Dashboard from "../components/Dashboard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import AddPost from "../components/AddPost";
import PostList from "../components/PostList";
import PlatformPage from "../components/PlatformPage";

export default function Home() {
  const [view, setView] = useState("posts");

  return (
    <div className="container">

      <Dashboard />

      <div className="toggle-buttons">

        <button
          className={view === "posts" ? "active" : ""}
          onClick={() => setView("posts")}
        >
          Posts
        </button>

        <button
          className={view === "platforms" ? "active" : ""}
          onClick={() => setView("platforms")}
        >
          Platforms
        </button>

      </div>

      {view === "posts" ? (
        <>
          <SearchBar />
          <CategoryFilter />

          <div className="main-content">
            <div className="left-panel">
              <AddPost />
            </div>

            <div className="right-panel">
              <PostList />
            </div>
          </div>
        </>
      ) : (
        <PlatformPage />
      )}

    </div>
  );
}