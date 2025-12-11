const map = new Map();

map.set("a", 10);
map.set("a", 20);
console.log("map", map);

console.log("map func", map.get("a"));

const set = new Set([2, 3, 4, 1, 1, 2]);

/**
 * object <> map
 * object drawbacks:
 * 1. key type can only be string or symbol
 * 2. does not maintain insertion order
 * 3. has prototype baggage
 * 4. bad when keys are not known ahead of time (can overwrite existing keys)
 *
 * array <> set
 * array drawbacks:
 * 1. allows duplicates
 * 2. includes is O(n)
 */
