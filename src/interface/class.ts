interface Armor {
  name: string
  type: string
  shield: boolean
}

interface Weapon {
  name: string
  type: string
}

interface ClassType {
  name: string
  hitDice: number
  attack: {
    melee: number
    missile: number
  }
  saves: {
    doom: number
    ray: number
    hold: number
    blast: number
    spell: number
  }
  armor: {
    bonus: number
    list: Armor[]
  }
  weapons: {
    rolls: number
    list: Weapon[]
  }
  spells?: string[][]
}

export type { ClassType, Armor }
