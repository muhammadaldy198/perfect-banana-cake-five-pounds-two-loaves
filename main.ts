import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

// Perfect Banana Cake: Five Pounds, Two Loaves
// One pound each of flour, butter, sugar, eggs and very ripe bananas,
// split across two pans so the batter actually fits and bakes evenly.
const lines = [
  "Perfect Banana Cake: Five Pounds, Two Loaves",
  "1. Heat oven 350°F (175°C); grease+line two 9×5-in pans—batter overflows one.",
  "2. Beat 1 lb (454 g) soft butter with 1 lb (454 g) sugar 4 min, pale and fluffy. Beat in 1 lb (454 g) eggs (~8 shelled) one by one, scraping bowl.",
  "3. Mash 1 lb (454 g) very ripe bananas (~4 peeled) chunky; add 2 tsp (10 ml) vanilla. Fold in, then 1 lb (454 g) plain flour + 2 tsp (10 g) baking powder + 1 tsp (5 g) salt, just till no streaks.",
  "4. Split, level, bake 50–60 min till deep gold, springy, edges pulling away, skewer with moist crumbs, no batter. Rest 15 min, turn out, cool on rack: tender honeyed crumb, caramel crust, warm banana-toffee perfume.",
  "Variations: 1) Brown butter; add 100 g toasted walnuts + ½ tsp (1 g) nutmeg. 2) Swirl in 100 g salted caramel + 1 g flaky salt.",
  "Tips: Moist crumb—pull at moist crumbs; 5 min more dries it. Even rise—room-temp butter/eggs trap air; oven shut 40 min. Banana flavour—skins black-speckled; pale fruit bakes bland.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n"));
chmodSync("/output/entry.txt", 0o644);
