import { useState } from "react";
import usePokemonList from "../hooks/usePokemonList";
import PokemonCard from "../components/PokemonCard";

function Pokedex() {
  const { pokemon, loading, error } = usePokemonList();
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredPokemon = pokemon.filter((poke) =>
    poke.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <p>Loading Pokémon...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section>
      <div className="page-header">
        <h1>Pokédex</h1>
        <p>Search through the original 151 Pokémon.</p>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Search Pokémon..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredPokemon.length === 0 ? (
        <p>No Pokémon found.</p>
      ) : (
        <div className="pokemon-grid">
          {filteredPokemon.map((poke) => (
            <PokemonCard key={poke.name} name={poke.name} url={poke.url} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Pokedex;