import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";

import type { CLICommand } from "./state.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Displays the names of 20 location areas",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the names of the previous 20 location areas",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "Detailed information about a specific location",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Name a Pokemon to attempt to catch it",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Shows stats of Pokemon in your Pokedex",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Shows the names of all the pokemon in your Pokedex",
      callback: commandPokedex,
    },
  };
}
