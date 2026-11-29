import React, { useMemo, useState } from 'react'
import {
  Search,
  Clock,
  Heart,
  Flame,
  SlidersHorizontal,
  X,
  Sparkles,
  Dices,
  ArrowUpDown,
  Camera,
} from 'lucide-react'
import {
  CuisineType,
  DifficultyLevel,
  Dish,
  EpisodeStage,
  Faction,
  SeasonId,
} from '../types/culinary'
import { getChefById, ORIGINAL_DISH_COUNT } from '../data'

export interface DishFilterState {
  search: string
  season: SeasonId | 'all'
  episode: EpisodeStage | 'all'
  faction: Faction | 'all'
  cuisine: CuisineType | 'all'
  difficulty: DifficultyLevel | 'all'
  onlyFavorites: boolean
  onlyOriginals: boolean
}

interface DishCatalogProps {
  dishes: Dish[]
  filters: DishFilterState
  onChangeFilters: (next: Partial<DishFilterState>) => void
  onResetFilters: () => void
  favorites: string[]
  onToggleFavorite: (dishId: string) => void
  onSelectDish: (dishId: string) => void
  onSelectChef: (chefId: string) => void
  searchInputRef: React.RefObject<HTMLInputElement | null>
}

const EPISODES: (EpisodeStage | 'all')[] = [
  'all',
  '第1期 · 入局战',
  '第2期 · 对决战',
  '进阶 · 主题/经营战',
  '半决赛 · 人生料理',
  '总决赛 · 封神之夜',
]

type SortMode = 'default' | 'fastest' | 'easiest'
const DIFF_RANK: Record<DifficultyLevel, number> = {
  家庭易复刻: 1,
  进阶功底: 2,
  大师挑战: 3,
}

const CUISINES: (CuisineType | 'all')[] = [
  'all',
  '川菜',
  '粤菜',
  '闽菜',
  '湘菜',
  '淮扬菜',
  '本帮菜',
  '创意融合',
  '面点小吃',
]

const DIFFICULTIES: (DifficultyLevel | 'all')[] = ['all', '家庭易复刻', '进阶功底', '大师挑战']

export const DishCatalog: React.FC<DishCatalogProps> = ({
  dishes,
  filters,
  onChangeFilters,
  onResetFilters,
  favorites,
  onToggleFavorite,
  onSelectDish,
  onSelectChef,
  searchInputRef,
}) => {
  const [sortMode, setSortMode] = useState<SortMode>('default')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const activeAdvancedFilterCount =
    (filters.episode !== 'all' ? 1 : 0) +
    (filters.faction !== 'all' ? 1 : 0) +
    (filters.cuisine !== 'all' ? 1 : 0) +
    (filters.difficulty !== 'all' ? 1 : 0)

  const filteredDishes = useMemo(() => {
    const q = filters.search.trim().toLowerCase()
    const list = dishes.filter((dish) => {
      if (filters.season !== 'all' && dish.season !== filters.season) return false
      if (filters.episode !== 'all' && dish.episode !== filters.episode) return false
      if (filters.faction !== 'all' && dish.faction !== filters.faction) return false
      if (filters.cuisine !== 'all' && dish.cuisine !== filters.cuisine) return false
      if (filters.difficulty !== 'all' && dish.difficulty !== filters.difficulty) return false
      if (filters.onlyFavorites && !favorites.includes(dish.id)) return false
      if (filters.onlyOriginals && !dish.originalImage) return false
      if (q) {
        const chef = getChefById(dish.chefId)
        const haystack = [
          dish.name,
          dish.englishName,
          dish.tagline,
          dish.cuisine,
          dish.episodeDetail,
          ...dish.tags,
          chef?.name ?? '',
          chef?.nickname ?? '',
          chef?.restaurant ?? '',
          ...dish.ingredients.flatMap((g) => g.items.map((i) => i.name)),
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    if (sortMode === 'fastest') {
      return [...list].sort(
        (a, b) =>
          a.prepTimeMinutes + a.cookTimeMinutes - (b.prepTimeMinutes + b.cookTimeMinutes)
      )
    }
    if (sortMode === 'easiest') {
      return [...list].sort((a, b) => DIFF_RANK[a.difficulty] - DIFF_RANK[b.difficulty])
    }
    return list
  }, [dishes, filters, favorites, sortMode])

  const handlePickRandom = () => {
    const pool = filteredDishes.length > 0 ? filteredDishes : dishes
    const chosen = pool[Math.floor(Math.random() * pool.length)]
    if (chosen) onSelectDish(chosen.id)
  }

  const hasActiveFilter =
    filters.search !== '' ||
    filters.season !== 'all' ||
    filters.episode !== 'all' ||
    filters.faction !== 'all' ||
    filters.cuisine !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.onlyFavorites ||
    filters.onlyOriginals

  return (
    <section id="dish-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Multi-dimensional Filter Console */}
      <div className="surface-card rounded-2xl p-3.5 sm:p-5 mb-6 sm:mb-8 space-y-3.5 sm:space-y-4">
        <div className="flex flex-col min-[680px]:flex-row gap-2.5 sm:gap-3 items-stretch min-[680px]:items-center justify-between">
          {/* Search Bar + Mobile Filter Toggle */}
          <div className="flex items-center gap-2 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#C9A25B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={filters.search}
                onChange={(e) => onChangeFilters({ search: e.target.value })}
                placeholder="搜菜名、厨师、食材或餐厅…"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0E0C0A]/75 [.light_&]:bg-[#F5EFE6] border border-[#C9A25B]/25 focus:border-[#C9A25B] focus:outline-none text-sm text-primary placeholder:text-muted transition-colors"
              />
              {filters.search && (
                <button
                  onClick={() => onChangeFilters({ search: '' })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className={`min-[680px]:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                mobileFiltersOpen || activeAdvancedFilterCount > 0
                  ? 'border-[#C9A25B] bg-[#C9A25B]/20 text-[#E4C88E] [.light_&]:text-[#8A6522]'
                  : 'border-[#C9A25B]/25 bg-[#0E0C0A]/70 [.light_&]:bg-[#EBE3D5] text-secondary'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>筛选</span>
              {activeAdvancedFilterCount > 0 && (
                <span className="min-w-4 h-4 px-1 rounded-full bg-[#C9A25B] text-[#0C0B0A] text-[10px] font-num font-bold flex items-center justify-center">
                  {activeAdvancedFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Season Switcher + Faction */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center shrink-0 rounded-xl p-1 bg-[#0E0C0A]/70 [.light_&]:bg-[#EBE3D5] border border-[#C9A25B]/20">
              {(
                [
                  { id: 'all', label: `全两季 (${dishes.length})` },
                  { id: 1, label: '第一季 (40)' },
                  { id: 2, label: '第二季 (40)' },
                ] as const
              ).map((s) => (
                <button
                  key={String(s.id)}
                  onClick={() => onChangeFilters({ season: s.id })}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    filters.season === s.id
                      ? 'bg-[#C9A25B] text-[#0C0B0A] shadow'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="hidden min-[680px]:flex items-center shrink-0 rounded-xl p-1 bg-[#0E0C0A]/70 [.light_&]:bg-[#EBE3D5] border border-[#C9A25B]/20">
              {(['all', '大厨', '小厨'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => onChangeFilters({ faction: f })}
                  className={`px-2.5 lg:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    filters.faction === f
                      ? f === '大厨'
                        ? 'bg-[#B8332A] text-white'
                        : 'bg-[#C9A25B] text-[#0C0B0A]'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {f === 'all' ? '全阵营' : f === '大厨' ? '红帅·大厨' : '黑卒·小厨'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Filter Rows (Always visible on Foldable >=680px & Desktop; collapsible on narrow mobile) */}
        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} min-[680px]:block space-y-3`}>
          {/* Mobile-only Faction Row inside collapsible drawer */}
          <div className="min-[680px]:hidden flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#C9A25B]/12">
            <span className="text-xs text-muted mr-1">阵营：</span>
            {(['all', '大厨', '小厨'] as const).map((f) => (
              <button
                key={f}
                onClick={() => onChangeFilters({ faction: f })}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  filters.faction === f
                    ? f === '大厨'
                      ? 'bg-[#B8332A] text-white'
                      : 'bg-[#C9A25B] text-[#0C0B0A]'
                    : 'text-secondary hover:text-primary bg-[#0E0C0A]/50 [.light_&]:bg-[#EBE3D5]'
                }`}
              >
                {f === 'all' ? '全阵营' : f === '大厨' ? '红帅·大厨' : '黑卒·小厨'}
              </button>
            ))}
          </div>

          {/* Episode & Stage Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#C9A25B]/12">
            <span className="text-xs text-muted flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9A25B]" />
              赛段期数：
            </span>
            {EPISODES.map((ep) => (
              <button
                key={ep}
                onClick={() => onChangeFilters({ episode: ep })}
                className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer border ${
                  filters.episode === ep
                    ? 'border-[#C9A25B] bg-[#C9A25B]/20 text-[#E4C88E] [.light_&]:text-[#8A6522] font-medium'
                    : 'border-[#C9A25B]/15 text-secondary hover:border-[#C9A25B]/40 hover:text-primary'
                }`}
              >
                {ep === 'all' ? '全部赛段' : ep}
              </button>
            ))}
          </div>

          {/* Cuisine & Difficulty Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted mr-1">菜系：</span>
              {CUISINES.map((c) => (
                <button
                  key={c}
                  onClick={() => onChangeFilters({ cuisine: c })}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                    filters.cuisine === c
                      ? 'bg-[#C9A25B]/25 text-[#E4C88E] [.light_&]:text-[#8A6522] font-medium'
                      : 'text-secondary hover:text-primary hover:bg-[#C9A25B]/10'
                  }`}
                >
                  {c === 'all' ? '全部' : c}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted mr-1">复刻难度：</span>
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => onChangeFilters({ difficulty: d })}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer border ${
                    filters.difficulty === d
                      ? 'border-[#C9A25B] bg-[#C9A25B]/20 text-[#E4C88E] [.light_&]:text-[#8A6522] font-medium'
                      : 'border-transparent text-secondary hover:text-primary'
                  }`}
                >
                  {d === 'all' ? '全部' : d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Summary + Sort + Random Picker */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted pt-2.5 border-t border-[#C9A25B]/10">
          <div className="flex items-center gap-2 flex-wrap">
            <span>
              共检索到{' '}
              <span className="font-num text-sm font-semibold text-[#C9A25B]">
                {filteredDishes.length}
              </span>{' '}
              道封神菜品
            </span>
            {filters.onlyFavorites && (
              <span className="text-[#E35D52]">· 仅展示已收藏菜谱</span>
            )}
            {hasActiveFilter && (
              <button
                onClick={onResetFilters}
                className="text-[#C9A25B] hover:underline flex items-center gap-0.5 ml-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                重置筛选
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onChangeFilters({ onlyOriginals: !filters.onlyOriginals })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                filters.onlyOriginals
                  ? 'bg-[#B8332A] text-white border-[#E35D52] shadow-sm'
                  : 'bg-[#0E0C0A]/60 [.light_&]:bg-[#EBE3D5] text-secondary hover:text-primary border-[#C9A25B]/25 hover:border-[#C9A25B]/55'
              }`}
              title="筛选展示腾讯视频《一饭封神》正片实拍原图菜品"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>仅看节目原图 ({ORIGINAL_DISH_COUNT})</span>
            </button>

            <div className="flex items-center gap-1 bg-[#0E0C0A]/60 [.light_&]:bg-[#EBE3D5] p-0.5 rounded-lg border border-[#C9A25B]/15">
              <ArrowUpDown className="w-3 h-3 text-[#C9A25B] ml-1.5" />
              {(
                [
                  { id: 'default', label: '赛段序' },
                  { id: 'fastest', label: '快手优先' },
                  { id: 'easiest', label: '新手优先' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSortMode(m.id)}
                  className={`px-2 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
                    sortMode === m.id
                      ? 'bg-[#C9A25B]/25 text-[#E4C88E] [.light_&]:text-[#8A6522] font-medium'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <button
              onClick={handlePickRandom}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C9A25B]/15 hover:bg-[#C9A25B]/28 text-[#E4C88E] [.light_&]:text-[#8A6522] border border-[#C9A25B]/35 font-medium transition-all cursor-pointer"
              title="从当前筛选结果中随机抽取一道今日封神菜"
            >
              <Dices className="w-3.5 h-3.5" />
              <span>今天吃什么？随机抽菜</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredDishes.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center space-y-3">
          <Sparkles className="w-10 h-10 text-[#C9A25B]/60 mx-auto" />
          <h3 className="font-display text-xl text-primary">暂未找到匹配的封神菜品</h3>
          <p className="text-sm text-secondary">试试放宽筛选条件，或更换食材/厨师关键词</p>
          <button
            onClick={onResetFilters}
            className="mt-2 px-5 py-2 rounded-full bg-[#C9A25B] text-[#0C0B0A] text-sm font-medium cursor-pointer"
          >
            查看全部 {dishes.length} 道菜谱
          </button>
        </div>
      ) : (
        /* Editorial Gallery Grid (2 crease-safe columns on Foldable >=680px, 3 on Desktop) */
        <div className="grid grid-cols-1 min-[680px]:grid-cols-2 lg:grid-cols-3 gap-5 min-[680px]:gap-7 lg:gap-6">
          {filteredDishes.map((dish) => {
            const chef = getChefById(dish.chefId)
            const isFav = favorites.includes(dish.id)
            const totalMin = dish.prepTimeMinutes + dish.cookTimeMinutes
            const isChampion = dish.verdict === '总决赛封神' || dish.verdict === '全场首位晋级'

            return (
              <article
                key={dish.id}
                onClick={() => onSelectDish(dish.id)}
                className="group surface-card rounded-2xl overflow-hidden hover:border-[#C9A25B]/55 hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Dish Studio Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#161310]">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A]/90 via-[#0C0B0A]/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#0C0B0A]/80 backdrop-blur-md text-[#E4C88E] border border-[#C9A25B]/35">
                        {dish.season === 1 ? '第一季' : '第二季'} · {dish.episode.split(' · ')[0]}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-medium backdrop-blur-md ${
                          isChampion
                            ? 'bg-[#B8332A]/90 text-white border border-[#F29C95]/40'
                            : 'bg-[#0C0B0A]/75 text-[#F5EFE6] border border-white/15'
                        }`}
                      >
                        {dish.verdict}
                      </span>
                      {dish.originalImage ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-emerald-950/85 text-emerald-200 border border-emerald-400/40 backdrop-blur-md">
                          <Camera className="w-2.5 h-2.5" />
                          节目原图
                        </span>
                      ) : (
                        <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-[#0C0B0A]/65 text-white/65 border border-white/10 backdrop-blur-md">
                          AI复刻图
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleFavorite(dish.id)
                      }}
                      title={isFav ? '取消收藏' : '收藏食谱'}
                      className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                        isFav
                          ? 'bg-[#B8332A] text-white'
                          : 'bg-[#0C0B0A]/65 text-white/80 hover:text-white hover:bg-[#0C0B0A]/90'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="flex items-center gap-2 text-[11px] text-[#E4C88E]/90 mb-1">
                      <span>{dish.cuisine}</span>
                      <span>·</span>
                      <span>{dish.difficulty}</span>
                      <span>·</span>
                      <span className="flex items-center gap-0.5 font-num">
                        <Clock className="w-3 h-3" />
                        {totalMin}分钟
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5EFE6] leading-snug group-hover:text-[#E4C88E] transition-colors line-clamp-1">
                      {dish.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <p className="text-xs sm:text-[13px] text-secondary leading-relaxed line-clamp-2">
                    {dish.tagline}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {dish.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-[#C9A25B]/10 text-[#C9A25B] [.light_&]:text-[#8A6522]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer: Chef Chip + Steps CTA */}
                  <div className="pt-3 border-t border-[#C9A25B]/12 flex items-center justify-between gap-2">
                    {chef && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectChef(chef.id)
                        }}
                        className="flex items-center gap-2 group/chef text-left min-w-0 cursor-pointer"
                      >
                        {chef.avatar ? (
                          <div className="relative w-8 h-8 shrink-0">
                            <img
                              src={chef.avatar}
                              alt={chef.name}
                              loading="lazy"
                              className={`w-8 h-8 rounded-full object-cover ring-1 ${
                                chef.avatarPosition === 'top' ? 'object-top' : 'object-center'
                              } ${
                                chef.faction === '大厨' ? 'ring-[#B8332A]/70' : 'ring-[#C9A25B]/60'
                              }`}
                            />
                            <span
                              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center font-display text-[9px] font-bold leading-none ${
                                chef.faction === '大厨' ? 'chess-piece-red' : 'chess-piece-black'
                              }`}
                            >
                              {chef.chessPiece}
                            </span>
                          </div>
                        ) : (
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center font-display text-xs font-bold shrink-0 ${
                              chef.faction === '大厨' ? 'chess-piece-red' : 'chess-piece-black'
                            }`}
                          >
                            {chef.chessPiece}
                          </span>
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-primary group-hover/chef:text-[#C9A25B] truncate flex items-center gap-1">
                            <span>{chef.name}</span>
                            {chef.nickname && (
                              <span className="text-[10px] text-muted">({chef.nickname})</span>
                            )}
                          </div>
                          <div className="text-[10px] text-muted truncate">{chef.restaurant}</div>
                        </div>
                      </button>
                    )}

                    <span className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-[#C9A25B] group-hover:translate-x-0.5 transition-transform">
                      <Flame className="w-3.5 h-3.5" />
                      详录做法
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
