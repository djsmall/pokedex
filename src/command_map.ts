import { State } from "./state";

export async function commandMap(initialState: State) {
  let next = initialState.nextLocationsURL ?? undefined;
  let previous = initialState.prevLocationsURL ?? undefined;
  const locations = await initialState.api.fetchLocations(next);
  initialState.nextLocationsURL = locations.next;
  initialState.prevLocationsURL = locations.previous;

  for (let i = 0; i < locations.results.length; i++) {
    console.log(locations.results[i].name);
  }
}
