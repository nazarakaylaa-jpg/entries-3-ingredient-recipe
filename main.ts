import { mkdirSync, writeFileSync } from "node:fs";

// The 3-Ingredient Home Recipe That Tastes Expensive
// One line, 157 characters: cacio e pepe — three pantry staples, one real
// technique (emulsify off the heat with starchy pasta water), restaurant result.
const entry =
  "Cacio e pepe: spaghetti, pecorino, black pepper \u2014 toss off the heat with starchy pasta water until the cheese melts into a glossy sauce coating every strand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
