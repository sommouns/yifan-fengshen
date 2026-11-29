export type SeasonId = 1 | 2

export type EpisodeStage =
  | '第1期 · 入局战'
  | '第2期 · 对决战'
  | '进阶 · 主题/经营战'
  | '半决赛 · 人生料理'
  | '总决赛 · 封神之夜'

export type Faction = '大厨' | '小厨'

export type CuisineType =
  | '川菜'
  | '粤菜'
  | '闽菜'
  | '湘菜'
  | '淮扬菜'
  | '本帮菜'
  | '面点小吃'
  | '创意融合'

export type DifficultyLevel = '家庭易复刻' | '进阶功底' | '大师挑战'

export type VerdictTag =
  | '总决赛封神'
  | '全场首位晋级'
  | '入局晋级'
  | '对决胜出'
  | '评审盛赞'
  | '经典名作'

export interface JudgeReview {
  judge: '谢霆锋' | '张勇（荣叔）' | '郑永麒（Vicky）'
  dimension: '美食世界观与创意' | '食材本味与火候' | '调味平衡与完成度'
  comment: string
}

export interface IngredientItem {
  name: string
  amount: number | null // null for "适量"
  unit: string
  note?: string
}

export interface IngredientGroup {
  category: string // e.g. '主料', '辅料', '灵魂腌料 / 酱汁', '装盘点缀'
  items: IngredientItem[]
}

export interface CookingStep {
  stepNumber: number
  phase: string // e.g. '选材初加工', '核心控温', '四次勾芡'
  title: string
  instruction: string
  heatLevel: string // e.g. '大火猛炒 · 210°C', '中小火慢煨 · 90°C', '冷锅冷油'
  durationMinutes?: number // optional timer trigger
  visualCue: string // key sensory indicator for home cooks
  chefTip: string // critical mistake-prevention tip
}

export interface FlavorProfile {
  umami: number // 鲜 1-5
  aroma: number // 香 1-5
  spicy: number // 辣 1-5
  tangy: number // 酸 1-5
  rich: number // 醇 1-5
}

export interface Dish {
  id: string
  name: string
  englishName: string
  season: SeasonId
  episode: EpisodeStage
  episodeDetail: string // e.g. '第一季 第1期 · 84进16 小厨入局战'
  chefId: string
  faction: Faction
  cuisine: CuisineType
  verdict: VerdictTag
  difficulty: DifficultyLevel
  prepTimeMinutes: number
  cookTimeMinutes: number
  baseServings: number
  image: string
  originalImage?: string
  aiImage?: string
  originalSource?: string
  tagline: string
  story: string
  flavorProfile: FlavorProfile
  judgeReviews: JudgeReview[]
  ingredients: IngredientGroup[]
  steps: CookingStep[]
  homeAdaptation: {
    equipment: string
    substitutions: string[]
    platingGuide: string
  }
  tags: string[]
  duelId?: string
}

export interface Chef {
  id: string
  name: string
  nickname?: string
  season: SeasonId
  faction: Faction
  chessPiece: '帅' | '仕' | '相' | '车' | '马' | '炮' | '卒'
  rankBadge: string // e.g. '第一季总冠军', '第二季总冠军', '亚军', '十六强'
  restaurant: string
  city: string
  honors: string[]
  cuisineFocus: CuisineType[]
  bio: string
  philosophy: string
  accentColor: string
  avatar?: string
  avatarPosition?: 'top' | 'center'
}

export interface Duel {
  id: string
  season: SeasonId
  stage: string
  themeIngredient: string
  title: string
  subtitle: string
  redDishId: string // 大厨 or 决赛一方
  blackDishId: string // 小厨 or 决赛另一方
  winnerDishId: string
  analysis: string
  judgeVerdict: string
}

export interface ShoppingItem {
  id: string
  dishId: string
  dishName: string
  name: string
  amountText: string
  category: string
  checked: boolean
}
