<script setup lang="ts">
import type { Kindred } from './interface/kindred'
import type { ClassType, Armor } from './interface/class'
import { ref } from 'vue'
import { rollDice } from './utils/rollDice'
import kindreds from './json/kindreds'
import classes from './json/classes'

type KindredName = keyof typeof kindreds
type ClassName = keyof typeof classes

// variables
const nativeKindred = ref<KindredName>('human')
const char = ref({
  abilities: {
    str: { value: 0, modifier: 0 },
    int: { value: 0, modifier: 0 },
    wis: { value: 0, modifier: 0 },
    dex: { value: 0, modifier: 0 },
    con: { value: 0, modifier: 0 },
    cha: { value: 0, modifier: 0 },
  },
  kindred: '',
  age: 0,
  languages: [] as string[],
  name: '',
  class: '',
  attack: {
    melee: 0,
    missile: 0,
  },
  saves: {
    doom: 0,
    ray: 0,
    hold: 0,
    blast: 0,
    spell: 0,
  },
  spells: [] as string[],
  ac: 0,
})

type Ability = keyof typeof char.value.abilities

// methods
function rollAbilities() {
  Object.keys(char.value.abilities).forEach((key) => {
    char.value.abilities[key as Ability].value = rollDice({
      sides: 6,
      quantity: 3,
    })
  })

  const values = Object.values(char.value.abilities)
  const allLessThanOrEqual6 = values.every((v) => v.value <= 6)
  const atLeast2LessThanOrEqual8 = values.filter((v) => v.value <= 8).length >= 2

  console.log('Rolled abilities:', char.value.abilities)

  if (allLessThanOrEqual6 || atLeast2LessThanOrEqual8) {
    rollAbilities()
  }
}

function determineKindred() {
  let kindred = nativeKindred.value
  const kindredTable: Array<KindredName> = [
    'breggle',
    'breggle',
    'breggle',
    'elf',
    'grimalkin',
    'human',
    'human',
    'human',
    'human',
    'mossling',
    'mossling',
    'woodgrue',
  ]

  if (rollDice({ sides: 6 }) >= 5) {
    kindred = kindredTable[Math.floor(Math.random() * kindredTable.length)]!
  }

  const kindredData: Kindred = kindreds[kindred]

  char.value.kindred = kindredData.name
  char.value.age = rollDice(kindredData.age)
  char.value.languages = kindredData.languages

  const name = kindredData.names[Math.floor(Math.random() * kindredData.names.length)]
  const surname = kindredData.surnames?.length
    ? kindredData.surnames[Math.floor(Math.random() * kindredData.surnames.length)]
    : ''
  char.value.name = `${name} ${surname}`.trim()

  char.value.class = kindredData.classes[Math.floor(Math.random() * kindredData.classes.length)]!

  if (kindredData.spells?.length) {
    char.value.spells.push(
      kindredData.spells[Math.floor(Math.random() * kindredData.spells.length)]!,
    )
  }
}

function determineClass() {
  const classData: ClassType = classes[char.value.class as keyof typeof classes]

  char.value.attack = classData.attack
  char.value.saves = classData.saves

  if (classData.spells?.length) {
    classData.spells.forEach((spellList) => {
      const spell = spellList[Math.floor(Math.random() * spellList.length)]!
      char.value.spells.push(spell)
    })
  }

  calcAc(classData.armor.list[Math.floor(Math.random() * classData.armor.list.length)]!)
}

function calcAc(armor: Armor) {}

function determineModifiers() {
  Object.keys(char.value.abilities).forEach((key) => {
    const ability = char.value.abilities[key as Ability]
    switch (true) {
      case ability.value <= 3:
        ability.modifier = -3
        break
      case ability.value <= 5:
        ability.modifier = -2
        break
      case ability.value <= 8:
        ability.modifier = -1
        break
      case ability.value <= 12:
        ability.modifier = 0
        break
      case ability.value <= 15:
        ability.modifier = 1
        break
      case ability.value <= 17:
        ability.modifier = 2
        break
      case ability.value >= 18:
        ability.modifier = 3
        break
      default:
        ability.modifier = 0
    }
  })
}

function createCharacter() {
  rollAbilities()
  determineModifiers()
  determineKindred()
  console.log('Character created:', char.value)
}

createCharacter()
</script>

<template>
  <main>
    <select
      class="form-select"
      aria-label="Select native kindred"
      @change="nativeKindred = ($event.target as HTMLSelectElement).value as KindredName"
    >
      <option selected value="1">Human</option>
      <option value="2">Elf</option>
      <option value="3">Dwarf</option>
    </select>
    <button @click="createCharacter">Create Character</button>
  </main>
</template>
