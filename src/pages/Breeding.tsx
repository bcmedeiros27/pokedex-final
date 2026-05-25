import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import usePokemonList from "../hooks/usePokemonList";
import usePokemonSpecies from "../hooks/usePokemonSpecies";
import {
  setParentOne,
  setParentTwo,
  clearParents,
} from "../features/breedingSlice";
import Modal from "../components/Modal";

function Breeding() {
  const dispatch = useDispatch();
  const { pokemon, loading, error } = usePokemonList();

  const parentOne = useSelector((state: RootState) => state.breeding.parentOne);
  const parentTwo = useSelector((state: RootState) => state.breeding.parentTwo);

  const [showModal, setShowModal] = useState<boolean>(false);

  const parentOneSpecies = usePokemonSpecies(parentOne?.name);
  const parentTwoSpecies = usePokemonSpecies(parentTwo?.name);

  const parentOneEggGroups =
    parentOneSpecies.species?.egg_groups.map((group) => group.name) || [];

  const parentTwoEggGroups =
    parentTwoSpecies.species?.egg_groups.map((group) => group.name) || [];

  const sharedEggGroups = parentOneEggGroups.filter((group) =>
    parentTwoEggGroups.includes(group)
  );

  const isCompatible = sharedEggGroups.length > 0;

  function handleParentOneChange(name: string) {
    const selectedPokemon = pokemon.find((poke) => poke.name === name) || null;
    dispatch(setParentOne(selectedPokemon));
  }

  function handleParentTwoChange(name: string) {
    const selectedPokemon = pokemon.find((poke) => poke.name === name) || null;
    dispatch(setParentTwo(selectedPokemon));
  }

  function getPokemonImage(url: string) {
    const id = url.split("/")[6];

    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }

  if (loading) {
    return <p>Loading Pokémon...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section>
      <h1>Pokémon Breeding Calculator</h1>

      <p>
        Select two Pokémon to check if they can breed based on shared egg
        groups.
      </p>

      <div className="breeding-card">
        <div className="form-group">
          <label>Parent 1</label>
          <select
            value={parentOne?.name || ""}
            onChange={(e) => handleParentOneChange(e.target.value)}
          >
            <option value="">Choose a Pokémon</option>
            {pokemon.map((poke) => (
              <option key={poke.name} value={poke.name}>
                {poke.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Parent 2</label>
          <select
            value={parentTwo?.name || ""}
            onChange={(e) => handleParentTwoChange(e.target.value)}
          >
            <option value="">Choose a Pokémon</option>
            {pokemon.map((poke) => (
              <option key={poke.name} value={poke.name}>
                {poke.name}
              </option>
            ))}
          </select>
        </div>

        <button
          className="button"
          disabled={!parentOne || !parentTwo}
          onClick={() => setShowModal(true)}
        >
          Check Breeding Result
        </button>

        <button
          className="button danger"
          onClick={() => dispatch(clearParents())}
        >
          Clear
        </button>
      </div>

      {parentOne && parentTwo && (
        <div className="result-card">
          <h2>Selected Parents</h2>

          <div className="parent-preview-row">
            <div className="parent-preview-card">
              <img src={getPokemonImage(parentOne.url)} alt={parentOne.name} />
              <h3>{parentOne.name}</h3>
              <p>Parent 1</p>
            </div>

            <div className="parent-preview-card">
              <img src={getPokemonImage(parentTwo.url)} alt={parentTwo.name} />
              <h3>{parentTwo.name}</h3>
              <p>Parent 2</p>
            </div>
          </div>

          <h3>Egg Groups</h3>

          <p>
            <strong>{parentOne.name}:</strong>{" "}
            {parentOneEggGroups.length > 0
              ? parentOneEggGroups.join(", ")
              : "Loading..."}
          </p>

          <p>
            <strong>{parentTwo.name}:</strong>{" "}
            {parentTwoEggGroups.length > 0
              ? parentTwoEggGroups.join(", ")
              : "Loading..."}
          </p>

          <h3>Result</h3>

          {isCompatible ? (
            <p className="success">
              Compatible. Shared egg group: {sharedEggGroups.join(", ")}
            </p>
          ) : (
            <p className="danger-text">Not compatible. No shared egg group.</p>
          )}
        </div>
      )}

      {showModal && parentOne && parentTwo && (
        <Modal
          title="Breeding Result"
          message={
            isCompatible
              ? `${parentOne.name} and ${
                  parentTwo.name
                } are compatible. Shared egg group: ${sharedEggGroups.join(
                  ", "
                )}.`
              : `${parentOne.name} and ${parentTwo.name} are not compatible because they do not share an egg group.`
          }
          onClose={() => setShowModal(false)}
        />
      )}
    </section>
  );
}

export default Breeding;