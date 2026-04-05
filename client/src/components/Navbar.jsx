import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "blue", color: "white" }}>
      <h2>TravelIQ</h2>
      <Link to="/" style={{ marginRight: "10px", color: "white" }}>Home</Link>
      <Link to="/dashboard" style={{ marginRight: "10px", color: "white" }}>Dashboard</Link>
      <Link to="/planner" style={{ marginRight: "10px", color: "white" }}>Planner</Link>
      <Link to="/calculator" style={{ color: "white" }}>Calculator</Link>
    </nav>
  );
}

export default Navbar;