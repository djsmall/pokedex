import { State } from "./state.js";

export async function commandHelp(initialState: State) {
  console.log(`Welcome to the Pokedex!`);
  console.log(`Usage:`);
  initialState.command.forEach((cmd) => {
    console.log(`${cmd.name}: ${cmd.description}`);
  });
}
