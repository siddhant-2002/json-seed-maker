import { generate } from "./generator.js";
import { saveToFile } from "./utils.js";

export function save(schema, count, file, options = {}) {
  const data = generate(schema, count, options);
  saveToFile(data, file);
  return data;
}

export { generate };
