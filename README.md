# Expense tracker

A small program that knows where the money went: in the terminal, and as a page in the browser. It is written in TypeScript, without a framework, and everything stays on your own device.

It belongs to the series *TypeScript from Scratch* on [raqolbi.my.id](https://raqolbi.my.id/notes/series/typescript/). Each part has a tag, `part-01` to `part-24`, so you can see what changes:

```sh
git diff part-13 part-14
```

## In the terminal

You need Node.js 24 or newer.

```sh
npm install
node src/main.ts help
node src/main.ts add "Fried noodles" 18.000 --kind food
node src/main.ts list
```

It saves to `money.json` in the folder where you are. `money.example.json` is a month of somebody who does not exist.

## In the browser

```sh
npm run dev
```

The page remembers its own list, in the storage of that browser. It does not share anything with the terminal.

## Where to look

| | |
| --- | --- |
| `src/entries.ts` | what an expense and an income are |
| `src/check.ts` | makes sure that data from outside really looks like that |
| `src/command.ts`, `src/run.ts` | the terminal: understanding a command, and doing it |
| `web/` | the page |
| `moving/` | a small JavaScript project, before and after |
| `rupiah/` | an npm package of its own |
| `review/` | a piece of generated code, and what is left of it after a review |

`npm run check` checks the types, `npm test` runs the tests, and `npm run build` makes the page.

## Licence

MIT
