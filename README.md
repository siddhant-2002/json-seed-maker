
# json-seed-maker

Generate random JSON data from a schema using Faker.js.

## Features
- Generate mock JSON data from a simple schema
- Supports nested objects, arrays, and custom types
- CLI and programmatic usage
- Optional seeding for reproducibility

## Schema Format
The schema is a JSON object where each key is a field name and the value is:
- A string: type name (see below)
- An array: random choice from the array
- An object: nested schema
- A function (programmatic use only): custom generator

**Example:**
```json
{
	"id": "id",
	"name": "name",
	"email": "email",
	"status": ["active", "inactive"],
	"profile": {
		"age": "age",
		"city": "city"
	}
}
```

### Supported Types
| Type       | Description         |
|------------|---------------------|
| id         | UUID                |
| name       | Full name           |
| firstName  | First name          |
| lastName   | Last name           |
| email      | Email address       |
| city       | City name           |
| country    | Country name        |
| product    | Product name        |
| price      | Price (string)      |
| age        | Integer 1-100       |
| date       | Past date (ISO)     |

## CLI Usage

```sh
# Generate 20 objects (default)
node bin/cli.js examples/schema.json

# Specify number of objects
node bin/cli.js examples/schema.json --count 10

# Save output to file
node bin/cli.js examples/schema.json --out output.json

# Use a seed for reproducibility
node bin/cli.js examples/schema.json --seed 123
```

## Programmatic Usage

```js
import { generate, save } from './src/index.js';

const schema = { ... };
const data = generate(schema, 5);
save(schema, 5, 'output.json');
```

## Error Handling
- Invalid schema or unknown types will throw errors.
- Arrays in schema must not be empty.
- Count must be a positive integer.
