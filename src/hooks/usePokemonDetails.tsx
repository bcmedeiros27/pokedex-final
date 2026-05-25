import { useEffect, useState } from "react";
import type { PokemonDetailsType } from "../types/Pokemon";

function usePokemonDetails(name: string | undefined) {
  const [pokemon, setPokemon] = useState<PokemonDetailsType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!name) return;

    async function fetchDetails() {
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Pokémon details.");
        }

        const data: PokemonDetailsType = await response.json();
        setPokemon(data);
      } catch (err) {
        setError("Could not load Pokémon details.");
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [name]);

  return { pokemon, loading, error };
}

export default usePokemonDetails;