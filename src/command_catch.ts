import { State } from "./state.js";

export async function commandCatch(initialState: State, ...args: string[]) {
  if (args.length === 0) {
    console.log(
      "Pokemon not found, enter 'explore' to see list of available Pokemon or 'help' for more options."
    );
    return;
  } else {
    const pokemon = await initialState.api.fetchPokemon(args[0]);
    const baseXp = pokemon.base_experience;
    const playerLvl = Math.ceil(Math.random() * 3 * baseXp);
    const catchChance = Math.ceil(Math.random() * 2 * baseXp);
    const caught = playerLvl > catchChance ? true : false;

    console.log(`Throwing a Pokeball at ${pokemon.name}...`);
    if (caught) {
      initialState.caughtPokemon[pokemon.name] = pokemon;
      console.log(`${pokemon.name} was caught!`);
      console.log("You may now inspect it with the inspect command.");
    } else {
      console.log(`Missed!`);
    }
  }
}
