import { generate, generateFromSchema } from "../src/generator.js";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

// Test: basic generation
const schema = {
  id: "id",
  name: "name",
  status: ["active", "inactive"],
  profile: { age: "age" }
};

const data = generate(schema, 3);
assert(Array.isArray(data) && data.length === 3, "Should generate array of correct length");
assert(typeof data[0].id === "string", "ID should be string");
assert(["active", "inactive"].includes(data[0].status), "Status should be valid");

// Test: error on unknown type
let errorCaught = false;
try {
  generateFromSchema({ foo: "notatype" });
} catch {
  errorCaught = true;
}
assert(errorCaught, "Should throw on unknown type");

console.log("All tests passed!");
