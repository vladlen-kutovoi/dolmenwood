export function rollDice(options: { sides: number; quantity?: number; modifier?: number }): number {
  const quantity = options.quantity ?? 1
  const modifier = options.modifier ?? 0
  let total = 0

  for (let i = 0; i < quantity; i++) {
    total += Math.floor(Math.random() * options.sides) + 1
  }

  return total + modifier
}
