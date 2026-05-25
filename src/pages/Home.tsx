import { Link } from "react-router-dom";

function Home() {
  return (
<section className="hero">
  <h1>Welcome to the Pokédex</h1>
  <p>
    Search Pokémon, view their stats, and check breeding compatibility.
  </p>

  <Link className="button" to="/pokedex">
    Open Pokédex
  </Link>

  <Link className="button" to="/breeding">
    Try Breeding Calculator
  </Link>
</section>
  );
}

export default Home;