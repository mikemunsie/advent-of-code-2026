import type { ComponentType } from 'react'

export type Answer = string | number | bigint

export interface Puzzle {
  day: number
  title: string
  part1: (input: string) => Answer
  part2: (input: string) => Answer
}

export interface DayViewProps {
  input: string
}

export type DayView = ComponentType<DayViewProps>
