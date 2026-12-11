import { mkdirSync, writeFileSync } from "node:fs";

// The 3-Ingredient Home Recipe That Tastes Expensive
// Cacio e pepe: three pantry staples, one real technique, restaurant result.
// The trick is emulsification: starchy pasta water plus pecorino, tossed
// OFF the heat, melts into a glossy sauce that coats every strand instead
// of clumping into cheese lumps — no cream, no butter, no fourth ingredient.

// The dish and its exactly three ingredients, as named constants so the
// entry stays honest about the 3-ingredient rule.
const DISH = "Cacio e pepe";
const INGREDIENTS = ["spaghetti", "pecorino", "black pepper"];

// The technique, kept as its own constant: this is what makes a 3-ingredient
// plate taste expensive, so it deserves to be named, not buried in a string.
const TECHNIQUE =
  "toss off the heat with starchy pasta water until the cheese melts into a glossy sauce coating every strand.";

// Assemble the single-line entry: "Dish: ingredient, ingredient,
// ingredient — technique." (157 chars, within the 1–160 limit.)
function buildEntry(
  dish: string,
  ingredients: string[],
  technique: string,
): string {
  return `${dish}: ${ingredients.join(", ")} \u2014 ${technique}`;
}

const entry = buildEntry(DISH, INGREDIENTS, TECHNIQUE);

// Guard the competition format: one line, 1–160 characters. Fail loudly
// instead of writing an entry that would be rejected on length.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error(
    `Invalid entry: expected 1 line of 1-160 chars, got ${entry.length} chars.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
