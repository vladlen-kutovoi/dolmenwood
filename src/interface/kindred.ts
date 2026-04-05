import classes from '@/json/classes'

interface Kindred {
  name: string
  age: {
    sides: number
    quantity: number
    modifier: number
  }
  languages: string[]
  classes: (keyof typeof classes)[]
  names: string[]
  surnames?: string[]
  spells?: string[]
}

export type { Kindred }
