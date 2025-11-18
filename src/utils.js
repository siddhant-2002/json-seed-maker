// Seedable random number generator (mulberry32)
export function createSeededRNG(seed) {
  let t = seed;
  return function() {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ t >>> 15, 1 | t);
    r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
    return ((r ^ r >>> 14) >>> 0) / 4294967296;
  };
}

// Helper to get a seeded or default random function
export function getRandom(options) {
  if (options && options.seed !== undefined && options.seed !== null) {
    // Accept string or number seed
    let s = typeof options.seed === "string" ? Array.from(options.seed).reduce((a, c) => a + c.charCodeAt(0), 0) : Number(options.seed);
    return createSeededRNG(s);
  }
  return Math.random;
}

import fs from "fs";
// Generate a random alphanumeric string of given length
export function randomString(length = 8, options = {}) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  const rand = getRandom(options);
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(rand() * chars.length));
  }
  return result;
}

export function randomChoice(arr, options = {}) {
  const rand = getRandom(options);
  const index = Math.floor(rand() * arr.length);
  return arr[index];
}

export function saveToFile(data, filename) {
  fs.writeFileSync(filename, JSON.stringify(data, null, 2), "utf8");
}
