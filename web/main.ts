import { KINDS, NAMES, type Entry } from "../src/entries.ts";
import { rupiah } from "../src/money.ts";
import { describe } from "../src/show.ts";
import { balance, effect, spentOn } from "../src/totals.ts";
import { find, make } from "./dom.ts";
import { readForm } from "./form.ts";
import { recall, remember } from "./memory.ts";

const left = find("left", HTMLElement);
const kinds = find("kinds", HTMLUListElement);
const list = find("entries", HTMLUListElement);
const form = find("form", HTMLFormElement);
const question = find("question", HTMLSpanElement);
const kindField = find("kind", HTMLLabelElement);
const problem = find("problem", HTMLParagraphElement);

let entries: Entry[] = [];

function row(...cells: HTMLElement[]): HTMLLIElement {
  const item = make("li");
  item.append(...cells);
  return item;
}

function entryRow(entry: Entry): HTMLLIElement {
  const remove = make("button", "×");
  remove.type = "button";
  remove.ariaLabel = `Remove ${describe(entry)}`;
  remove.addEventListener("click", () => change(entries.filter((one) => one !== entry)));
  return row(make("small", entry.date), make("span", describe(entry)), make("span", rupiah(effect(entry))), remove);
}

function render(): void {
  left.textContent = rupiah(balance(entries));
  kinds.replaceChildren(...KINDS.map((kind) => row(make("span", NAMES[kind]), make("span", rupiah(spentOn(entries, kind))))));
  list.replaceChildren(...entries.map(entryRow));
}

function change(next: Entry[]): void {
  entries = next;
  remember(entries);
  render();
}

function ask(): void {
  const income = new FormData(form).get("type") === "income";
  question.textContent = income ? "From whom?" : "What for?";
  kindField.hidden = income;
}

function empty(): void {
  form.reset();
  const date = form.elements.namedItem("date");
  if (date instanceof HTMLInputElement) date.value = new Date().toLocaleDateString("sv-SE");
  ask();
}

form.addEventListener("change", ask);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const entry = readForm(new FormData(form));
  problem.textContent = entry.ok ? "" : entry.problem;
  if (!entry.ok) return;
  change([...entries, entry.value]);
  empty();
});

kindField.querySelector("select")?.append(...KINDS.map((kind) => new Option(NAMES[kind], kind)));
const saved = recall();
if (saved.ok) entries = saved.value;
else problem.textContent = saved.problem;
empty();
render();
