import "./../styles/app.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🚀 <span>Postify Pro</span>
      </div>

      <div className="nav-links">
        <a href="#">Dashboard</a>
        <a href="#">Posts</a>
        <a href="#">Analytics</a>
      </div>
    </nav>
  );
}