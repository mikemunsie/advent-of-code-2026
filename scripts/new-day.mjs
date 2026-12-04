import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const day = Number(process.argv[2])
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error('Usage: npm run new-day -- <day 1-25>')
  process.exit(1)
}

const folder = `day${String(day).padStart(2, '0')}`
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'src', 'days', folder)

if (existsSync(dir)) {
  console.error(`${dir} already exists`)
  process.exit(1)
}

mkdirSync(dir, { recursive: true })
writeFileSync(join(dir, 'input.txt'), '')
writeFileSync(
  join(dir, 'index.ts'),
  `import type { Puzzle } from '../../types.ts'

const puzzle: Puzzle = {
  day: ${day},
  title: 'Untitled',
  part1(_input) {
    throw new Error('Not implemented')
  },
  part2(_input) {
    throw new Error('Not implemented')
  },
}

export default puzzle
`,
)

console.log(`Created src/days/${folder}`)
console.log(`Put the puzzle input in src/days/${folder}/input.txt`)
