import hljs from 'highlight.js/lib/core'
import typescript from 'highlight.js/lib/languages/typescript'
import { useEffect, useMemo, useState } from 'react'
import { loadDays } from './days/load.ts'
import { formatAnswer, formatMs, runPart, type RunResult } from './run.ts'
import type { Puzzle } from './types.ts'
import './App.css'

hljs.registerLanguage('typescript', typescript)

function highlightTypeScript(code: string): string {
  return hljs.highlight(code, { language: 'typescript' }).value
}

type Solver = Puzzle['part1']

// Strict Mode invokes useMemo twice in dev. Cache by solver identity so each
// part's body runs once; a new function from HMR or a new input still recomputes.
const partResults = new WeakMap<Solver, Map<string, RunResult>>()

function runPartOnce(fn: Solver, input: string): RunResult {
  let byInput = partResults.get(fn)
  if (!byInput) {
    byInput = new Map()
    partResults.set(fn, byInput)
  }
  const cached = byInput.get(input)
  if (cached) return cached
  const result = runPart(fn, input)
  byInput.set(input, result)
  return result
}

const days = loadDays()

function initialDay(): number | null {
  const fromHash = Number(location.hash.slice(1))
  if (days.some((day) => day.puzzle.day === fromHash)) return fromHash
  return days[0]?.puzzle.day ?? null
}

function folderName(day: number): string {
  return `day${String(day).padStart(2, '0')}`
}

export default function App() {
  const [dayNumber, setDayNumber] = useState(initialDay)
  const selected = days.find((day) => day.puzzle.day === dayNumber) ?? null

  useEffect(() => {
    if (dayNumber != null) history.replaceState(null, '', `#${dayNumber}`)
  }, [dayNumber])

  const part1 = useMemo(
    () => (selected ? runPartOnce(selected.puzzle.part1, selected.input) : null),
    [selected],
  )
  const part2 = useMemo(
    () => (selected ? runPartOnce(selected.puzzle.part2, selected.input) : null),
    [selected],
  )
  const solutionHtml = useMemo(
    () => (selected ? highlightTypeScript(selected.source) : ''),
    [selected],
  )

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <p className="year">2026</p>
          <h1>Advent of Code</h1>
        </div>
        <ul className="day-list">
          {days.map((day) => (
            <li key={day.puzzle.day}>
              <button
                type="button"
                className={day.puzzle.day === dayNumber ? 'active' : undefined}
                onClick={() => setDayNumber(day.puzzle.day)}
              >
                <span className="day-label">Day {day.puzzle.day}</span>
                <span className="day-name">{day.puzzle.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="commands">
          <p>Commands</p>
          <code>npm run dev</code>
          <code>npm run solve -- 1</code>
          <code>npm run new-day -- 1</code>
        </div>
      </aside>
      <main className="main">
        {selected && part1 && part2 ? (
          <>
            <header className="main-header">
              <h2>
                Day {selected.puzzle.day}
                {selected.puzzle.title ? ` — ${selected.puzzle.title}` : ''}
              </h2>
              <p className="meta">
                {selected.input.trim().length === 0
                  ? 'No input yet'
                  : `${selected.input.split('\n').filter((line) => line.trim()).length} lines`}
              </p>
            </header>
            {selected.input.trim().length === 0 && (
              <p className="banner">
                Paste the puzzle input into <code>src/days/{folderName(selected.puzzle.day)}/input.txt</code>.
              </p>
            )}
            <div className="results">
              <Result title="Part 1" value={formatAnswer(part1.value)} error={part1.error} ms={part1.ms} />
              <Result title="Part 2" value={formatAnswer(part2.value)} error={part2.error} ms={part2.ms} />
            </div>
            {selected.View && (
              <section className="panel">
                <h3>View</h3>
                <selected.View input={selected.input} />
              </section>
            )}
            <details className="panel source input">
              <summary>Input</summary>
              <pre>{selected.input || '(empty)'}</pre>
            </details>
            <details className="panel source" open>
              <summary>Solution</summary>
              <pre><code dangerouslySetInnerHTML={{ __html: solutionHtml }} /></pre>
            </details>
          </>
        ) : (
          <section className="empty">
            <h2>No days yet</h2>
            <p>
              Create the first puzzle with <code>npm run new-day -- 1</code>, then put the puzzle input in{' '}
              <code>src/days/day01/input.txt</code>.
            </p>
          </section>
        )}
      </main>
    </div>
  )
}

function Result({
  title,
  value,
  error,
  ms,
}: {
  title: string
  value: string
  error?: string
  ms: number
}) {
  return (
    <article className="part">
      <header>
        <h3>{title}</h3>
        <span className="time">{formatMs(ms)}</span>
      </header>
      {error ? <p className="error">{error}</p> : <p className="answer">{value}</p>}
    </article>
  )
}
