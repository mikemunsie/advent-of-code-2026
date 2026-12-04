import type { DayView, Puzzle } from '../types.ts'

export interface LoadedDay {
  puzzle: Puzzle
  input: string
  source: string
  View?: DayView
}

interface PuzzleModule {
  default: Puzzle
}

interface ViewModule {
  default: DayView
}

const puzzleModules = import.meta.glob<PuzzleModule>('./*/index.ts', { eager: true })
const sourceModules = import.meta.glob<string>('./*/index.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const inputModules = import.meta.glob<string>('./*/input.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const viewModules = import.meta.glob<ViewModule>('./*/View.tsx', { eager: true })

function dayId(path: string): string | null {
  const match = path.match(/^\.\/(day\d+)\//)
  return match?.[1] ?? null
}

export function loadDays(): LoadedDay[] {
  const byDay = new Map<string, LoadedDay>()

  for (const [path, mod] of Object.entries(puzzleModules)) {
    const id = dayId(path)
    if (!id) continue
    byDay.set(id, { puzzle: mod.default, input: '', source: sourceModules[path] ?? '' })
  }

  for (const [path, input] of Object.entries(inputModules)) {
    const day = byDay.get(dayId(path) ?? '')
    if (day) day.input = input
  }

  for (const [path, mod] of Object.entries(viewModules)) {
    const day = byDay.get(dayId(path) ?? '')
    if (day) day.View = mod.default
  }

  return [...byDay.values()].sort((a, b) => a.puzzle.day - b.puzzle.day)
}
