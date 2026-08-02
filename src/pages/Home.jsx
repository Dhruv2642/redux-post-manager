import Dashboard from "../components/Dashboard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import AddPost from "../components/AddPost";
import PostsList from "../components/PostList";
import Statistics from "../components/Statistics";
import PerformancePanel from "../components/PerformancePanel";

export default function Home() {
  return (
    <div className="container">
      <Dashboard />

      <SearchBar />

      <CategoryFilter />

      <AddPost />

      <PostsList />

      <Statistics />

      <PerformancePanel />
    </div>
  );
}