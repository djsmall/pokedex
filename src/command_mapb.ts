import { State } from "./state";

export async function commandMapB(initialState: State) {
  let previous = initialState.prevLocationsURL ?? undefined;
  if (previous === undefined) {
    console.log("You're on the first page");
    return;
  } else {
    const locations = await initialState.api.fetchLocations(previous);
    initialState.nextLocationsURL = locations.next;
    initialState.prevLocationsURL = locations.previous;
    for (let i = 0; i < locations.results.length; i++) {
      console.log(locations.results[i].name);
    }
  }
}
