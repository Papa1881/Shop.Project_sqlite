import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div style={{maxWidth: 960, margin: "0 auto", padding: 24}}>
      <nav style={{display:"flex", gap:12, marginBottom: 24}}>
        <Link to="/">Home</Link>
        <Link to="/products-list">Products</Link>
        <a href="/admin" target="_blank" rel="noreferrer">Admin</a>
      </nav>
      <Outlet />
    </div>
  );
}
