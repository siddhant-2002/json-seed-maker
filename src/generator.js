import { typeMap } from "./typeMap.js";
import { randomChoice} from "./utils.js";


export function generateFromSchema(schema, options = {}) {
  if (schema === undefined || schema === null) {
    throw new Error("Schema is undefined or null");
  }
  if (typeof schema === "function") return schema(options);

  if (Array.isArray(schema)) {
    if (schema.length === 0) throw new Error("Array in schema is empty");
    return randomChoice(schema, options);
  }

  if (typeof schema === "object") {
    const result = {};
    for (const key in schema) {
      if (!Object.prototype.hasOwnProperty.call(schema, key)) continue;
      try {
        result[key] = generateFromSchema(schema[key], options);
      } catch (err) {
        throw new Error(`Error in field '${key}': ${err.message}`);
      }
    }
    return result;
  }

  if (typeof schema === "string") {
    const generator = typeMap[schema];
    if (!generator) throw new Error(`Unknown type: ${schema}`);
    return generator(options);
  }

  throw new Error(`Unsupported schema value: ${schema}`);
}

export function generate(schema, count = 20, options = {}) {
  if (typeof count !== "number" || isNaN(count) || count < 1) {
    throw new Error("Count must be a positive integer");
  }
  if (!schema || typeof schema !== "object") {
    throw new Error("Schema must be a valid object");
  }
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push(generateFromSchema(schema, options));
  }
  return data;
}
