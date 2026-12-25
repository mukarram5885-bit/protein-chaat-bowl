import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** One vivid five-minute high-protein snack bowl recipe, at most 180 characters. */
const RECIPE =
  "Mix 1 cup Greek yogurt with 1/2 cup roasted chickpeas; top with peanuts, diced cucumber, lemon, cumin and chili for a crunchy 5-minute protein chaat.";

const LIMIT = 180;
const DEFAULT_OUTPUT = "/output/entry.txt";

function validate(text: string): string {
  const recipe = text.trim();
  if (recipe.length === 0) {
    throw new Error("Recipe is empty.");
  }
  if (/\r|\n/.test(recipe)) {
    throw new Error("Recipe must be exactly one line.");
  }
  if (/[\u0000-\u001f\u007f]/.test(recipe)) {
    throw new Error("Recipe contains a control character.");
  }
  if (Array.from(recipe).length > LIMIT) {
    throw new Error(`Recipe is longer than ${LIMIT} characters.`);
  }
  return recipe;
}

function main(): void {
  const target = process.argv[2] ?? DEFAULT_OUTPUT;
  const recipe = validate(RECIPE);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, recipe, "utf8");
  console.log(`${Array.from(recipe).length} characters written to ${target}`);
}

main();
