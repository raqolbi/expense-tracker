import { sample } from "./sample.ts";
import { list, totals } from "./show.ts";
import { load, save } from "./store.ts";

const PATH = "money.json";

const entries = await load(PATH);
if (entries.length === 0) {
  await save(PATH, sample);
  console.log("Saved the example. Run me again.");
} else {
  console.log(list(entries));
  console.log(totals(entries));
}
