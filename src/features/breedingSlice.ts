import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PokemonListItem } from "../types/Pokemon";

type BreedingState = {
  parentOne: PokemonListItem | null;
  parentTwo: PokemonListItem | null;
};

const initialState: BreedingState = {
  parentOne: null,
  parentTwo: null,
};

const breedingSlice = createSlice({
  name: "breeding",
  initialState,
  reducers: {
    setParentOne: (state, action: PayloadAction<PokemonListItem | null>) => {
      state.parentOne = action.payload;
    },

    setParentTwo: (state, action: PayloadAction<PokemonListItem | null>) => {
      state.parentTwo = action.payload;
    },

    clearParents: (state) => {
      state.parentOne = null;
      state.parentTwo = null;
    },
  },
});

export const { setParentOne, setParentTwo, clearParents } =
  breedingSlice.actions;

export default breedingSlice.reducer;