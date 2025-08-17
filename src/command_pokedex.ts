import { State } from "./state.js";

export async function commandPokedex(initialState: State) {
  console.log("Your Pokedex: ");
  for (let i = 0; i < Object.entries(initialState.caughtPokemon).length; i++) {
    console.log(` - ${Object.entries(initialState.caughtPokemon)[i][0]}`);
  }
}
