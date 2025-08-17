import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: " hello world  ",
    expected: ["hello", "world"],
  },
  {
    input: "  yabba dabba   ",
    expected: ["yabba", "dabba"],
  },
  {
    input: "  Link! Listen!   ",
    expected: ["link!", "listen!"],
  },
  {
    input: "  bleep bloop   ",
    expected: ["bleep", "bloop"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    // TODO: call cleanInput with the input here
    cleanInput(input);
    // The `expect` and `toHaveLength` functions are from vitest
    // they will fail the test if the condition is not met
    expect(cleanInput(input)).toHaveLength(expected.length);
    for (const i in expected) {
      // likewise, the `toBe` function will fail the test if the values are not equal
      expect(cleanInput(input)[i]).toBe(expected[i]);
    }
  });
});
