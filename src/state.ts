import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI, PokemonEncounter } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  command: Map<string, CLICommand>;
  api: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  caughtPokemon: Record<string, PokemonEncounter>;
};

export function initState(): State {
  let nextLocationsURL = null;
  let prevLocationsURL = null;

  const caughtPokemon = {}; // Changed from pokedexEntry

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex >>",
  });

  const commands = getCommands();
  const commandsArrayOfEntries = Object.entries(commands);
  let mappedCommands = new Map();
  commandsArrayOfEntries.forEach(([key, cmd]) => {
    mappedCommands.set(cmd.name, cmd);
  });

  const pokeLocations = new PokeAPI();

  return {
    readline: rl,
    command: mappedCommands,
    api: pokeLocations,
    nextLocationsURL: nextLocationsURL,
    prevLocationsURL: prevLocationsURL,
    caughtPokemon: caughtPokemon, // Changed from pokedex
  };
}
