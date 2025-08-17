/*
*** REPL.TS ***
Description: This script establishes a prompt for the pokedex app to take in user commands, and then calls the command based on that user's input.

*/

import { State } from "./state.js";

export function startREPL(initialState: State) {
  const rl = initialState.readline;

  rl.prompt();

  rl.on("line", async (input: string) => {
    const userPromptInputArray: string[] = cleanInput(input);
    if (userPromptInputArray.length === 0) {
      rl.prompt();
      return;
    }
    const commandInput = userPromptInputArray[0];
    const args = userPromptInputArray.slice(1);

    const commands = initialState.command;
    const cmd = commands.get(commandInput);
    if (!cmd) {
      console.log(
        `Unknown command: "${commandInput}". Type "help" for a list of commands.`
      );
      rl.prompt();
      return;
    }

    try {
      await cmd.callback(initialState, ...args);
    } catch (e) {
      console.log(e);
    }
  });
}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}
