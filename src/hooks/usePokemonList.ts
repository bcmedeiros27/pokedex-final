import { useEffect, useState } from "react";
import type { PokemonListItem, PokemonListResponse } from "../types/Pokemon";

function usePokemonList() {
  const [pokemon, setPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=151"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Pokémon.");
        }

        const data: PokemonListResponse = await response.json();
        setPokemon(data.results);
      } catch (err) {
        setError("Something went wrong while loading Pokémon.");
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, []);

  return { pokemon, loading, error };
}

export default usePokemonList;