import { State } from "./state.js";

export async function commandInspect(initialState: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a pokemon name");
  }
  const name = args[0];
  const pokemon = initialState.caughtPokemon[name];
  if (!pokemon) {
    throw new Error("you have not caught that pokemon");
  }

  const capitalizedName =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  console.log(`Name: ${capitalizedName}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log(`Stats: `);
  for (let i = 0; i < pokemon.stats.length; i++) {
    console.log(
      `    -${pokemon.stats[i].stat.name}: ${pokemon.stats[i].base_stat}`
    );
  }
  console.log(`Types: `);
  for (let i = 0; i < pokemon.types.length; i++) {
    console.log(`    - ${pokemon.types[i].type.name}`);
  }
}
