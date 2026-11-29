import { CHEFS as RAW_CHEFS } from './chefs'
import { DISHES_S1_PART1 } from './dishesS1Part1'
import { DISHES_S1_PART2 } from './dishesS1Part2'
import { DISHES_S1_PART3 } from './dishesS1Part3'
import { DISHES_S1_PART4 } from './dishesS1Part4'
import { DISHES_S2_PART1 } from './dishesS2Part1'
import { DISHES_S2_PART2 } from './dishesS2Part2'
import { DISHES_S2_PART3 } from './dishesS2Part3'
import { DISHES_S2_PART4 } from './dishesS2Part4'
import { DUELS } from './duels'
import {
  ORIGINAL_CHEF_COUNT,
  ORIGINAL_CHEF_PORTRAITS,
  ORIGINAL_DISH_COUNT,
  ORIGINAL_DISH_MEDIA,
} from './originalMedia'
import { Chef, Dish } from '../types/culinary'

const RAW_DISHES: Dish[] = [
  ...DISHES_S1_PART1,
  ...DISHES_S1_PART2,
  ...DISHES_S1_PART3,
  ...DISHES_S1_PART4,
  ...DISHES_S2_PART1,
  ...DISHES_S2_PART2,
  ...DISHES_S2_PART3,
  ...DISHES_S2_PART4,
]

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './'
  return `${base}${path.replace(/^\/+/, '')}`
}

/**
 * Default `image` to cohesive black-gold studio photography (`aiImage`) for a unified
 * fine-dining gallery aesthetic, while preserving all 24 verified Tencent Video broadcast
 * frames in `originalImage` for one-click toggling in both the gallery and recipe modal.
 */
export const DISHES: Dish[] = RAW_DISHES.map((dish) => {
  const aiResolved = assetUrl(dish.image)
  const orig = ORIGINAL_DISH_MEDIA[dish.id]
  if (!orig) {
    return {
      ...dish,
      image: aiResolved,
      aiImage: aiResolved,
    }
  }
  const origResolved = assetUrl(orig.url)
  return {
    ...dish,
    image: aiResolved,
    originalImage: origResolved,
    aiImage: aiResolved,
    originalSource: orig.source,
  }
})

export const CHEFS: Chef[] = RAW_CHEFS.map((chef) => {
  const portrait = ORIGINAL_CHEF_PORTRAITS[chef.id]
  if (!portrait) return chef
  return {
    ...chef,
    avatar: assetUrl(portrait.url),
    avatarPosition: portrait.objectPosition,
  }
})

export { DUELS, ORIGINAL_DISH_COUNT, ORIGINAL_CHEF_COUNT }

export const CHEF_MAP: Record<string, Chef> = Object.fromEntries(
  CHEFS.map((chef) => [chef.id, chef])
)

export const DISH_MAP: Record<string, Dish> = Object.fromEntries(
  DISHES.map((dish) => [dish.id, dish])
)

export function getChefById(chefId: string): Chef | undefined {
  return CHEF_MAP[chefId]
}

export function getDishesByChef(chefId: string): Dish[] {
  return DISHES.filter((d) => d.chefId === chefId)
}

export function getDishById(dishId: string): Dish | undefined {
  return DISH_MAP[dishId]
}
