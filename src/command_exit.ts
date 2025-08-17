import { State } from "./state.js";

export async function commandExit(initialState: State) {
  console.log("Closing the Pokedex... Goodbye!");
  initialState.readline.close();
  process.exit(0);
}
