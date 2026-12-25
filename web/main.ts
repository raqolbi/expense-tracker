import { KINDS, NAMES, type Entry } from "../src/entries.ts";
import { rupiah } from "../src/money.ts";
import { sample } from "../src/sample.ts";
import { describe } from "../src/show.ts";
import { balance, effect, spentOn } from "../src/totals.ts";
import { find, make } from "./dom.ts";

const left = find("left", HTMLElement);
const kinds = find("kinds", HTMLUListElement);
const list = find("entries", HTMLUListElement);

function row(...cells: HTMLElement[]): HTMLLIElement {
  const item = make("li");
  item.append(...cells);
  return item;
}

function render(entries: Entry[]): void {
  left.textContent = rupiah(balance(entries));
  kinds.replaceChildren(...KINDS.map((kind) => row(make("span", NAMES[kind]), make("span", rupiah(spentOn(entries, kind))))));
  list.replaceChildren(
    ...entries.map((entry) => row(make("small", entry.date), make("span", describe(entry)), make("span", rupiah(effect(entry))))),
  );
}

render(sample);
