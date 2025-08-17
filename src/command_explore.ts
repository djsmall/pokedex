import { State } from "./state";

export async function commandExplore(initialState: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Unknown location. Please try again.");
    return;
  } else {
    const location = await initialState.api.fetchLocation(args[0]);
    console.log(`Exploring ${args[0]}...`);
    console.log("Found Pokemon:");
    for (let i = 0; i < location.pokemon_encounters.length; i++) {
      console.log(` - ${location.pokemon_encounters[i].pokemon.name}`);
    }
  }
}
