#!/usr/bin/env node
import { Command } from 'commander';
import fs from 'fs';
import { generate, save } from '../src/index.js';

const program = new Command();

program
  .name('json-seed-maker')
  .description('Generate random JSON data from a schema file')
  .argument('<schema>', 'Path to schema JSON')
  .option('-c, --count <n>', 'Number of objects', 20)
  .option('-o, --out <file>', 'Output file')
  .option('-s, --seed <n>', 'Seed for reproducible output')
  .showHelpAfterError()
  .action((schemaPath, options) => {
    try {
      if (!fs.existsSync(schemaPath)) {
        console.error(`Schema file not found: ${schemaPath}`);
        process.exit(1);
      }
      const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
      const count = Number(options.count);
      if (isNaN(count) || count < 1) {
        console.error('Count must be a positive integer.');
        process.exit(1);
      }
      const data = generate(schema, count, { seed: options.seed });

      if (options.out) {
        save(schema, count, options.out, { seed: options.seed });
        console.log(`Saved ${count} objects to ${options.out}`);
      } else {
        console.log(JSON.stringify(data, null, 2));
      }
    } catch (err) {
      console.error('Error:', err.message);
      process.exit(1);
    }
  });

program.parse();
