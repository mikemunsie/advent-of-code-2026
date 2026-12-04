import type { Answer } from './types.ts'

export interface RunResult {
  value?: Answer
  error?: string
  ms: number
}

export function runPart(fn: (input: string) => Answer, input: string): RunResult {
  const start = performance.now()
  try {
    const value = fn(input)
    return { value, ms: performance.now() - start }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return { error: message, ms: performance.now() - start }
  }
}

export function formatAnswer(value: Answer | undefined): string {
  if (value === undefined) return ''
  return value.toString()
}

export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms.toFixed(ms < 10 ? 2 : 1)} ms`
  return `${(ms / 1000).toFixed(2)} s`
}
