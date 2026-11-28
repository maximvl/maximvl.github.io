export type CategoryKey =
  | 'weapons'
  | 'armour'
  | 'jewellery'
  | 'jewels'
  | 'flasks'
  | 'heist'
  | 'tinctures'
  | 'maps';

export interface CategoryInfo {
  key: CategoryKey;
  label: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { key: 'weapons', label: 'Weapons' },
  { key: 'armour', label: 'Armour' },
  { key: 'jewellery', label: 'Jewellery' },
  { key: 'jewels', label: 'Jewels' },
  { key: 'flasks', label: 'Flasks' },
  { key: 'heist', label: 'Heist' },
  { key: 'tinctures', label: 'Tinctures' },
  { key: 'maps', label: 'Maps' }
];

export interface ItemClassInfo {
  key: string;
  label: string;
  category: CategoryKey;
  /** Representative white base item icon from the PoEDB asset CDN. */
  icon?: string;
}

const itemIcon = (path: string): string => `https://cdn.poedb.tw/image/Art/2DItems/${path}`;

/**
 * Item classes used by the Vaal implicit table. The key is the poedb href, so
 * the scraper can match the table's links without maintaining a second list.
 */
export const ITEM_CLASSES: ItemClassInfo[] = [
  {
    key: 'Claws',
    label: 'Claws',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/Claws/Claw1.webp')
  },
  {
    key: 'Daggers',
    label: 'Daggers',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/Daggers/Dagger1.webp')
  },
  {
    key: 'Wands',
    label: 'Wands',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/Wands/Wand1.webp')
  },
  {
    key: 'One_Hand_Swords',
    label: 'One Hand Swords',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/OneHandSwords/OneHandSword1.webp')
  },
  {
    key: 'Thrusting_One_Hand_Swords',
    label: 'Thrusting One Hand Swords',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/Rapiers/Rapier1.webp')
  },
  {
    key: 'One_Hand_Axes',
    label: 'One Hand Axes',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/OneHandAxes/OneHandAxe1.webp')
  },
  {
    key: 'One_Hand_Maces',
    label: 'One Hand Maces',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/OneHandMaces/OneHandMace1.webp')
  },
  {
    key: 'Bows',
    label: 'Bows',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/Bows/Bow1.webp')
  },
  {
    key: 'Staves',
    label: 'Staves',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/Staves/Staff1.webp')
  },
  {
    key: 'Two_Hand_Swords',
    label: 'Two Hand Swords',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/TwoHandSwords/TwoHandSword1.webp')
  },
  {
    key: 'Two_Hand_Axes',
    label: 'Two Hand Axes',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/TwoHandAxes/TwoHandAxe1.webp')
  },
  {
    key: 'Two_Hand_Maces',
    label: 'Two Hand Maces',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/TwoHandMaces/TwoHandMace1.webp')
  },
  {
    key: 'Quivers',
    label: 'Quivers',
    category: 'weapons',
    icon: itemIcon('Quivers/QuiverSerrated.webp')
  },
  {
    key: 'Sceptres',
    label: 'Sceptres',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/Scepters/scepter1.webp')
  },
  {
    key: 'Rune_Daggers',
    label: 'Rune Daggers',
    category: 'weapons',
    icon: itemIcon('Weapons/OneHandWeapons/Daggers/Dagger3.webp')
  },
  {
    key: 'Warstaves',
    label: 'Warstaves',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/Staves/Staff4.webp')
  },
  {
    key: 'Fishing_Rods',
    label: 'Fishing Rods',
    category: 'weapons',
    icon: itemIcon('Weapons/TwoHandWeapons/FishingRods/FishingRod1.webp')
  },

  {
    key: 'Gloves',
    label: 'Gloves',
    category: 'armour',
    icon: itemIcon('Armours/Gloves/GlovesStr1.webp')
  },
  {
    key: 'Boots',
    label: 'Boots',
    category: 'armour',
    icon: itemIcon('Armours/Boots/BootsStr1.webp')
  },
  {
    key: 'Body_Armours',
    label: 'Body Armours',
    category: 'armour',
    icon: itemIcon('Armours/BodyArmours/BodyStr1A.webp')
  },
  {
    key: 'Helmets',
    label: 'Helmets',
    category: 'armour',
    icon: itemIcon('Armours/Helmets/HelmetStr1.webp')
  },
  {
    key: 'Shields',
    label: 'Shields',
    category: 'armour',
    icon: itemIcon('Armours/Shields/ShieldStr1.webp')
  },

  {
    key: 'Amulets',
    label: 'Amulets',
    category: 'jewellery',
    icon: itemIcon('Amulets/Amulet1.webp')
  },
  {
    key: 'Rings',
    label: 'Rings',
    category: 'jewellery',
    icon: itemIcon('Rings/Ring1.webp')
  },
  {
    key: 'Belts',
    label: 'Belts',
    category: 'jewellery',
    icon: itemIcon('Belts/Belt1.webp')
  },

  {
    key: 'Jewels',
    label: 'Jewels',
    category: 'jewels',
    icon: itemIcon('Jewels/basicstr.webp')
  },
  {
    key: 'Abyss_Jewels',
    label: 'Abyss Jewels',
    category: 'jewels',
    icon: itemIcon('Jewels/MurderousEye.webp')
  },

  { key: 'Life_Flasks', label: 'Life Flasks', category: 'flasks' },
  { key: 'Mana_Flasks', label: 'Mana Flasks', category: 'flasks' },
  { key: 'Hybrid_Flasks', label: 'Hybrid Flasks', category: 'flasks' },
  { key: 'Utility_Flasks', label: 'Utility Flasks', category: 'flasks' },
  {
    key: 'Critical_Utility_Flasks',
    label: 'Critical Utility Flasks',
    category: 'flasks'
  },

  { key: 'Contracts', label: 'Contracts', category: 'heist' },
  { key: 'Blueprints', label: 'Blueprints', category: 'heist' },
  { key: 'Trinkets', label: 'Trinkets', category: 'heist' },

  { key: 'Tinctures', label: 'Tinctures', category: 'tinctures' },
  { key: 'Maps', label: 'Maps', category: 'maps' }
];

export const ITEM_CLASS_BY_KEY: Record<string, ItemClassInfo> = Object.fromEntries(
  ITEM_CLASSES.map((itemClass) => [itemClass.key, itemClass])
);

export const ITEM_CLASS_ORDER: Record<string, number> = Object.fromEntries(
  ITEM_CLASSES.map((itemClass, index) => [itemClass.key, index])
);

export const CATEGORY_ORDER: Record<CategoryKey, number> = Object.fromEntries(
  CATEGORIES.map((category, index) => [category.key, index])
) as Record<CategoryKey, number>;
