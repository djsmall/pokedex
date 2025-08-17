import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor() {
    this.cache = new Cache(1000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const locationUrl = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/`;
    const cacheVal =
      typeof locationUrl === "string" ? this.cache.get(locationUrl) : undefined;
    if (cacheVal !== undefined) {
      return cacheVal;
    }

    const response = await fetch(locationUrl, {
      method: "GET",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result: ShallowLocations = await response.json();
    // console.log(result);
    this.cache.add(locationUrl, result);
    return result;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationUrl = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const response = await fetch(locationUrl, {
      method: "GET",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result: Location = await response.json();
    // console.log(result);
    return result;
  }

  async fetchPokemon(pokemonName: string): Promise<PokemonEncounter> {
    const pokemonUrl = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const response = await fetch(pokemonUrl, {
      method: "GET",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result: PokemonEncounter = await response.json();
    // console.log(result);
    return result;
  }
}

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: EncounterMethodRate[];
  location: Location;
  names: Name[];
  pokemon_encounters: PokemonEncounter[];
};

export interface EncounterMethodRate {
  encounter_method: EncounterMethod;
  version_details: VersionDetail[];
}

export interface EncounterMethod {
  name: string;
  url: string;
}

export interface VersionDetail {
  rate: number;
  version: Version;
}

export interface Version {
  name: string;
  url: string;
}

export interface Name {
  name: string;
  language: Language;
}

export interface Language {
  name: string;
  url: string;
}

export interface PokemonEncounter {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  pokemon: Pokemon;
  stats: Stat[];
  types: Type[];
}

export interface Pokemon {
  name: string;
  url: string;
}

export interface VersionDetail2 {
  version: Version2;
  max_chance: number;
  encounter_details: EncounterDetail[];
}

export interface Version2 {
  name: string;
  url: string;
}

export interface EncounterDetail {
  min_level: number;
  max_level: number;
  condition_values: any[];
  chance: number;
  method: Method;
}

export interface Method {
  name: string;
  url: string;
}
export interface Stat {
  base_stat: number;
  effort: number;
  stat: Stat2;
}
export interface Stat2 {
  name: string;
  url: string;
}
export interface Type {
  slot: number;
  type: Type2;
}

export interface Type2 {
  name: string;
  url: string;
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Location[];
};
