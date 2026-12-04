import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { formatAnswer, formatMs, runPart } from './run.ts'
import type { Puzzle } from './types.ts'

const arg = process.argv[2]
if (!arg) {
  console.error('Usage: npm run solve -- <day>')
  process.exit(1)
}

const day = Number(arg)
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error('Day must be an integer from 1 to 25.')
  process.exit(1)
}

const folder = `day${String(day).padStart(2, '0')}`
const dir = fileURLToPath(new URL(`./days/${folder}/`, import.meta.url))
const source = join(dir, 'index.ts')

if (!existsSync(source)) {
  console.error(`No solution at src/days/${folder}.`)
  console.error(`Create one with: npm run new-day -- ${day}`)
  process.exit(1)
}

const loaded = (await import(pathToFileURL(source).href)) as { default: Puzzle }
const puzzle = loaded.default
const inputPath = join(dir, 'input.txt')
const input = existsSync(inputPath) ? readFileSync(inputPath, 'utf8') : ''

console.log(`Day ${puzzle.day}: ${puzzle.title}`)

for (const [label, solve] of [
  ['Part 1', puzzle.part1],
  ['Part 2', puzzle.part2],
] as const) {
  const result = runPart(solve, input)
  if (result.error) {
    console.error(`${label}: error (${formatMs(result.ms)})`)
    console.error(result.error)
    process.exitCode = 1
    continue
  }
  console.log(`${label}: ${formatAnswer(result.value)} (${formatMs(result.ms)})`)
}
