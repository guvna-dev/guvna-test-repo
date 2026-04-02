import { greet, add } from "./index.js";

function assert(condition: boolean, msg: string): void {
  if (!condition) throw new Error(`Assertion failed: ${msg}`);
}

assert(greet("World") === "Hello, World!", "greet should format correctly");
assert(add(2, 3) === 5, "add should sum correctly");
assert(add(-1, 1) === 0, "add should handle negatives");

console.log("All tests passed");
