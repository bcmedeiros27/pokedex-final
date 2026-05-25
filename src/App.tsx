import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Home from "./pages/Home.tsx";
import Pokedex from "./pages/Pokedex.tsx";
import PokemonDetails from "./pages/PokemonDetails.tsx";
import Breeding from "./pages/Breeding.tsx";
import About from "./pages/About.tsx";

function App() {
  return (
    <>
      <Navbar />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokedex" element={<Pokedex />} />
          <Route path="/pokemon/:name" element={<PokemonDetails />} />
          <Route path="/breeding" element={<Breeding />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}

export default App;