import { Cache } from "./pokecache.js";
import { describe, expect, test } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 1500, // 1/2 second
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000, // 1 second
  },
  {
    key: "https://example.com/path",
    val: { treasure: "honey" },
    interval: 1000, // 1 second
  },
])("Cache adds and reaps entries", async ({ key, val, interval }) => {
  const cache = new Cache(interval); // Set interval to 200 ms

  cache.add(key, val);
  expect(cache.get(key)).toEqual(val);

  // Wait a bit longer than the interval so reap has time to work
  await new Promise((resolve) => setTimeout(resolve, interval + 100));

  expect(cache.get(key)).toBeUndefined();

  cache.stopReapLoop();
});
