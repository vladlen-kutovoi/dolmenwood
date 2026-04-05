import type { ClassType } from '../interface/class'
export default {
  bard: {
    name: 'Bard',
    hitDice: 6,
    attack: {
      melee: 0,
      missile: 0,
    },
    saves: {
      doom: 13,
      ray: 14,
      hold: 13,
      blast: 15,
      spell: 15,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'None',
          type: 'none',
          shield: false,
        },
        {
          name: 'Leather armour',
          type: 'leather',
          shield: false,
        },
        {
          name: 'Chainmail',
          type: 'chainmail',
          shield: false,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Club',
          type: 'club',
        },
        {
          name: '3 Daggers',
          type: 'dagger',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Sling + 20 stone',
          type: 'sling',
        },
        {
          name: 'Shortbow + 20 arrow',
          type: 'shortbow',
        },
        {
          name: 'Shortsword',
          type: 'shortsword',
        },
      ],
    },
  },
  cleric: {
    name: 'Cleric',
    hitDice: 6,
    attack: {
      melee: 0,
      missile: 0,
    },
    saves: {
      doom: 11,
      ray: 12,
      hold: 13,
      blast: 16,
      spell: 14,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'Leather armour',
          type: 'leather',
          shield: false,
        },
        {
          name: 'Leather armour + shield',
          type: 'leather',
          shield: true,
        },
        {
          name: 'Chainmail',
          type: 'chainmail',
          shield: false,
        },
        {
          name: 'Chainmail + shield',
          type: 'chainmail',
          shield: true,
        },
        {
          name: 'Plate mail',
          type: 'platemail',
          shield: false,
        },
        {
          name: 'Plate mail + shield',
          type: 'platemail',
          shield: true,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Mace',
          type: 'mace',
        },
        {
          name: 'Shortsword',
          type: 'shortsword',
        },
        {
          name: 'Warhammer',
          type: 'warhammer',
        },
      ],
    },
  },
  enchanter: {
    name: 'Enchanter',
    hitDice: 6,
    attack: {
      melee: 0,
      missile: 0,
    },
    saves: {
      doom: 11,
      ray: 12,
      hold: 13,
      blast: 16,
      spell: 14,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'None',
          type: 'none',
          shield: false,
        },
        {
          name: 'Leather armour',
          type: 'leather',
          shield: false,
        },
        {
          name: 'Chainmail',
          type: 'chainmail',
          shield: false,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Club',
          type: 'club',
        },
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Shortbow + 20 arrow',
          type: 'shortbow',
        },
        {
          name: 'Spear',
          type: 'spear',
        },
        {
          name: 'Staff',
          type: 'staff',
        },
      ],
    },
    spells: [
      [
        'Deathly Blossom',
        'Fog Cloud',
        'Gust of Wind',
        'Proof Against Deadly Harm',
        'Rune of Vanishing',
        'Sway the Mortal Mind',
      ],
      [
        'Awe',
        'Beguilement',
        'Breath of the Wind',
        'Cloak of Darkness',
        'Conjure Treats',
        'Dancing Flame',
        'Disguise Object',
        'Fairy Dust',
        'Flame Charm',
        'Fool’s Gold',
        'Forgetting',
        'Masquerade',
        'Mirth and Malice',
        'Moon Sight',
        'Seeming',
        'Silver Tongue',
        'Subtle Sight',
        'Through the Keyhole',
        'Vanishing',
        'Walk in Shadows',
      ],
    ],
  },
  fighter: {
    name: 'Fighter',
    hitDice: 8,
    attack: {
      melee: 1,
      missile: 1,
    },
    saves: {
      doom: 12,
      ray: 13,
      hold: 14,
      blast: 15,
      spell: 16,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'Leather armour',
          type: 'leather',
          shield: false,
        },
        {
          name: 'Leather armour + shield',
          type: 'leather',
          shield: true,
        },
        {
          name: 'Chainmail',
          type: 'chainmail',
          shield: false,
        },
        {
          name: 'Chainmail + shield',
          type: 'chainmail',
          shield: true,
        },
        {
          name: 'Plate mail',
          type: 'platemail',
          shield: false,
        },
        {
          name: 'Plate mail + shield',
          type: 'platemail',
          shield: true,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Crossbow + 20 quarrels',
          type: 'crossbow',
        },
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Mace',
          type: 'mace',
        },
        {
          name: 'Shortsword',
          type: 'shortsword',
        },
        {
          name: 'Spear',
          type: 'spear',
        },
      ],
    },
  },
  friar: {
    name: 'Friar',
    hitDice: 4,
    attack: {
      melee: 0,
      missile: 0,
    },
    saves: {
      doom: 11,
      ray: 12,
      hold: 13,
      blast: 16,
      spell: 14,
    },
    armor: {
      bonus: 2,
      list: [
        {
          name: 'None',
          type: 'none',
          shield: false,
        },
      ],
    },
    weapons: {
      rolls: 1,
      list: [
        {
          name: 'Club',
          type: 'club',
        },
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Sling + 20 stones',
          type: 'sling',
        },
        {
          name: 'Sling + 20 stones',
          type: 'sling',
        },
        {
          name: 'Staff',
          type: 'staff',
        },
        {
          name: 'Staff',
          type: 'staff',
        },
      ],
    },
  },
  hunter: {
    name: 'Hunter',
    hitDice: 8,
    attack: {
      melee: 1,
      missile: 2,
    },
    saves: {
      doom: 12,
      ray: 13,
      hold: 14,
      blast: 15,
      spell: 16,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'Leather armour',
          type: 'leather',
          shield: false,
        },
        {
          name: 'Leather armour + shield',
          type: 'leather',
          shield: true,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Longbow + 20 arrows (shortbow for Small characters)',
          type: 'longbow',
        },
        {
          name: 'Longbow + 20 arrows (shortbow for Small characters)',
          type: 'longbow',
        },
        {
          name: 'Shortsword',
          type: 'shortsword',
        },
        {
          name: 'Sling + 20 stones',
          type: 'sling',
        },
      ],
    },
  },
  knight: {
    name: 'Knight',
    hitDice: 8,
    attack: {
      melee: 1,
      missile: 1,
    },
    saves: {
      doom: 12,
      ray: 13,
      hold: 12,
      blast: 15,
      spell: 15,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'Chainmail',
          type: 'chainmail',
          shield: false,
        },
        {
          name: 'Chainmail + shield',
          type: 'chainmail',
          shield: true,
        },
        {
          name: 'Chainmail + shield',
          type: 'chainmail',
          shield: true,
        },
        {
          name: 'Plate mail',
          type: 'platemail',
          shield: false,
        },
        {
          name: 'Plate mail + shield',
          type: 'platemail',
          shield: true,
        },
        {
          name: 'Plate mail + shield',
          type: 'platemail',
          shield: true,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Lance (spear for Small characters)',
          type: 'lance',
        },
        {
          name: 'Lance (spear for Small characters)',
          type: 'lance',
        },
        {
          name: 'Lance (spear for Small characters)',
          type: 'lance',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Mace',
          type: 'mace',
        },
      ],
    },
  },
  magician: {
    name: 'Magician',
    hitDice: 4,
    attack: {
      melee: 0,
      missile: 0,
    },
    saves: {
      doom: 14,
      ray: 14,
      hold: 13,
      blast: 16,
      spell: 14,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'None',
          type: 'none',
          shield: false,
        },
      ],
    },
    weapons: {
      rolls: 1,
      list: [
        {
          name: 'Dagger',
          type: 'dagger',
        },
        {
          name: 'Staff',
          type: 'staff',
        },
      ],
    },
    spells: [
      [
        'Fairy Servant, Ingratiate, Ventriloquism',
        'Firelight, Ignite / Extinguish, Shield of Force',
        'Decipher, Glyph of Sealing, Vapours of Dream',
        'Crystal Resonance, Ioun Shard, Shield of Force',
        'Decipher, Ignite / Extinguish, Ioun Shard',
        'Crystal Resonance, Floating Disc, Vapours of Dream',
      ],
    ],
  },
  thief: {
    name: 'Thief',
    hitDice: 4,
    attack: {
      melee: 0,
      missile: 0,
    },
    saves: {
      doom: 13,
      ray: 14,
      hold: 13,
      blast: 15,
      spell: 15,
    },
    armor: {
      bonus: 0,
      list: [
        {
          name: 'None',
          type: 'none',
          shield: false,
        },
        {
          name: 'Leather armour',
          type: 'leather',
          shield: false,
        },
      ],
    },
    weapons: {
      rolls: 2,
      list: [
        {
          name: 'Club',
          type: 'club',
        },
        {
          name: '3 daggers',
          type: 'dagger',
        },
        {
          name: 'Longsword',
          type: 'longsword',
        },
        {
          name: 'Shortbow + 20 arrows',
          type: 'shortbow',
        },
        {
          name: 'Shortsword',
          type: 'shortsword',
        },
        {
          name: 'Sling + 20 stones',
          type: 'sling',
        },
      ],
    },
  },
} satisfies Record<string, ClassType>
