# Advent of Code 2026

A place to work through [Advent of Code 2026](https://adventofcode.com/2026). Each day is a small TypeScript module. The same solvers run in the terminal and in a local page that shows both answers and how long they took.

Requires Node.js 22 or newer.

## Setup

```bash
npm install
```

## A new day

Scaffold the folder, then paste the puzzle input from the site:

```bash
npm run new-day -- 1
```

That creates:

```text
src/days/day01/
  index.ts    # part1 and part2
  input.txt   # puzzle input
```

`index.ts` exports a puzzle with `day`, `title`, `part1`, and `part2`. Both parts receive the raw input as a string and return a string, number, or bigint.

Run it from the terminal:

```bash
npm run solve -- 1
```

Or open the page and pick the day from the sidebar (the URL hash remembers the selection):

```bash
npm run dev
```

Days are picked up automatically. Nothing else needs to be registered.

An optional `src/days/dayNN/View.tsx` can render a custom view of that day's input. Export a default React component that takes `{ input: string }`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local page with answers for every day |
| `npm run solve -- <day>` | Print both parts for one day |
| `npm run new-day -- <day>` | Scaffold `src/days/dayNN` |
| `npm run build` | Typecheck and production build |
| `npm run preview` | Serve the production build |
| `npm run lint` | Lint with oxlint |
