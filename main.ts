import { mkdirSync, writeFileSync } from "node:fs";

// Save the Oversalted Soup entry: numbered steps, ordinary kitchen items,
// real amounts and times, under 120 words, no brands and no links.
// Revision: guests arrive in 20 minutes, so steps are timed to fit:
// 10-minute simmer, 2-minute rebalance, 5-minute rest = 17 minutes total.
const LINES = [
  "Principle: only dilution truly lowers salt; acid and sweetness just rebalance flavour.",
  "1. For 2 litres soup, ladle out 700 ml and set aside.",
  "2. Add 700 ml water, 200 g unsalted chopped vegetables and 1 tablespoon olive oil; simmer 10 minutes.",
  "3. Stir in 1 tablespoon lemon juice and 1 teaspoon sugar; simmer 2 minutes.",
  "4. Taste. If bland, return reserved soup 100 ml at a time; if still salty, repeat step 1 with 400 ml.",
  "5. Rest 5 minutes, taste again, serve; freeze leftover reserved soup for seasoning plain dishes.",
];

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  const text = LINES.join("\n");
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n");
  console.log(text);
}

main();
