import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#333", padding: "10px" }}>
      <Link to="/" style={{ color: "white", margin: "10px" }}>Home</Link>
      <Link to="/login" style={{ color: "white", margin: "10px" }}>Login</Link>
      <Link to="/register" style={{ color: "white", margin: "10px" }}>Register</Link>
      <Link to="/dashboard" style={{ color: "white", margin: "10px" }}>Dashboard</Link>
    </nav>
  );
}

export default Navbar;