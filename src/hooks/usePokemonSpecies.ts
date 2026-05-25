import { useEffect, useState } from "react";
import type { PokemonSpeciesType } from "../types/Pokemon";

function usePokemonSpecies(name: string | undefined) {
  const [species, setSpecies] = useState<PokemonSpeciesType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!name) return;

    async function fetchSpecies() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon-species/${name}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch species data.");
        }

        const data: PokemonSpeciesType = await response.json();
        setSpecies(data);
      } catch (err) {
        setError("Could not load breeding data.");
      } finally {
        setLoading(false);
      }
    }

    fetchSpecies();
  }, [name]);

  return { species, loading, error };
}

export default usePokemonSpecies;