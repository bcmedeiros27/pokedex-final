import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import usePokemonDetails from "../hooks/usePokemonDetails";
import { setParentOne, setParentTwo } from "../features/breedingSlice";
import type { PokemonListItem } from "../types/Pokemon";

function PokemonDetails() {
  const { name } = useParams();
  const { pokemon, loading, error } = usePokemonDetails(name);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (loading) {
    return <p>Loading details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!pokemon) {
    return <p>No Pokémon found.</p>;
  }

  const image =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default;

  function handleSetParent(parentNumber: 1 | 2) {
    if (!pokemon) {
      return;
    }

    const selectedPokemon: PokemonListItem = {
      name: pokemon.name,
      url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/`,
    };

    if (parentNumber === 1) {
      dispatch(setParentOne(selectedPokemon));
    } else {
      dispatch(setParentTwo(selectedPokemon));
    }

    navigate("/breeding");
  }

  return (
    <section className="details-page">
      <Link to="/pokedex" className="button small">
        Back to Pokédex
      </Link>

      <div className="details-card">
        <img src={image} alt={pokemon.name} />

        <div>
          <h1>{pokemon.name}</h1>

          <div className="button-row">
            <button className="button" onClick={() => handleSetParent(1)}>
              Set as Parent 1
            </button>

            <button
              className="button secondary"
              onClick={() => handleSetParent(2)}
            >
              Set as Parent 2
            </button>
          </div>

          <p>
            <strong>ID:</strong> {pokemon.id}
          </p>

          <p>
            <strong>Height:</strong> {pokemon.height}
          </p>

          <p>
            <strong>Weight:</strong> {pokemon.weight}
          </p>

          <h3>Types</h3>
          <div className="type-list">
            {pokemon.types.map((item) => (
              <span key={item.type.name} className="type-badge">
                {item.type.name}
              </span>
            ))}
          </div>

          <h3>Abilities</h3>
          <ul>
            {pokemon.abilities.map((item) => (
              <li key={item.ability.name}>{item.ability.name}</li>
            ))}
          </ul>

          <h3>Stats</h3>

          <div className="stats-list">
            {pokemon.stats.map((item) => (
              <div className="stat-row" key={item.stat.name}>
                <span className="stat-name">{item.stat.name}</span>

                <div className="stat-bar-background">
                  <div
                    className="stat-bar-fill"
                    style={{ width: `${Math.min(item.base_stat, 100)}%` }}
                  ></div>
                </div>

                <span className="stat-number">{item.base_stat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PokemonDetails;