import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Pokédex Final BCM</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/pokedex">Pokédex</Link>
        <Link to="/breeding">Breeding</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;