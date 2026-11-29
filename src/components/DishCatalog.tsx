import React, { useMemo, useState } from 'react'
import {
  Search,
  Clock,
  Heart,
  SlidersHorizontal,
  X,
  Sparkles,
  Dices,
  Camera,
  ArrowRight,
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
  const [drawerOpen, setDrawerOpen] = useState(false)

  const activeAdvancedFilterCount =
    (filters.episode !== 'all' ? 1 : 0) +
    (filters.faction !== 'all' ? 1 : 0) +
    (filters.cuisine !== 'all' ? 1 : 0) +
    (filters.difficulty !== 'all' ? 1 : 0) +
    (sortMode !== 'default' ? 1 : 0)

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
    <section id="dish-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      {/* Minimalist Fine-Dining Concierge Bar (70% less visual clutter!) */}
      <div className="mb-10 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#D4AF6A]/15">
          {/* Season Minimal Underline Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'all', label: `全两季典藏`, count: dishes.length },
                { id: 1, label: '第一季', count: 40 },
                { id: 2, label: '第二季', count: 40 },
              ] as const
            ).map((s) => {
              const active = filters.season === s.id
              return (
                <button
                  key={String(s.id)}
                  onClick={() => onChangeFilters({ season: s.id })}
                  className={`relative pb-2 text-sm sm:text-base font-display tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#EBD2A0] [.light_&]:text-[#825E1F] font-semibold'
                      : 'text-muted hover:text-primary'
                  }`}
                >
                  <span>{s.label}</span>
                  <span className="ml-1.5 font-num text-[11px] opacity-65">{s.count}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#D4AF6A] to-transparent" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Right Controls: Minimal Search + Visual Mode + Filter Drawer + Random */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#D4AF6A]/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={filters.search}
                onChange={(e) => onChangeFilters({ search: e.target.value })}
                placeholder="搜菜名、主厨或食材…"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-[#110F0D]/90 [.light_&]:bg-[#EFE8DB] border border-[#D4AF6A]/20 focus:border-[#D4AF6A]/65 focus:outline-none text-xs sm:text-sm text-primary placeholder:text-muted transition-colors"
              />
              {filters.search && (
                <button
                  onClick={() => onChangeFilters({ search: '' })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Visual Mode Pill: Michelin Dark-Gold Studio vs Broadcast Originals */}
            <button
              onClick={() => onChangeFilters({ onlyOriginals: !filters.onlyOriginals })}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs tracking-wide border transition-all cursor-pointer whitespace-nowrap ${
                filters.onlyOriginals
                  ? 'bg-[#D4AF6A]/18 border-[#D4AF6A]/70 text-[#EBD2A0] [.light_&]:text-[#825E1F] font-medium'
                  : 'border-[#D4AF6A]/20 text-secondary hover:text-primary hover:border-[#D4AF6A]/45'
              }`}
              title="切换展示腾讯视频《一饭封神》正片实拍原图菜品"
            >
              <Camera className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>{filters.onlyOriginals ? `节目原图 (${ORIGINAL_DISH_COUNT})` : '节目原图'}</span>
            </button>

            {/* Collapsible Filter Drawer Button */}
            <button
              onClick={() => setDrawerOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs tracking-wide border transition-all cursor-pointer whitespace-nowrap ${
                drawerOpen || activeAdvancedFilterCount > 0
                  ? 'bg-[#D4AF6A]/15 border-[#D4AF6A]/65 text-[#EBD2A0] [.light_&]:text-[#825E1F] font-medium'
                  : 'border-[#D4AF6A]/20 text-secondary hover:text-primary hover:border-[#D4AF6A]/45'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>筛选</span>
              {activeAdvancedFilterCount > 0 && (
                <span className="min-w-4 h-4 px-1 rounded-full bg-[#D4AF6A] text-[#070605] text-[10px] font-num font-bold flex items-center justify-center">
                  {activeAdvancedFilterCount}
                </span>
              )}
            </button>

            <button
              onClick={handlePickRandom}
              className="p-2 rounded-full border border-[#D4AF6A]/25 text-[#D4AF6A] hover:bg-[#D4AF6A]/12 hover:border-[#D4AF6A]/60 transition-all cursor-pointer shrink-0"
              title="今日盲盒品鉴 · 随机抽取一道封神名菜"
            >
              <Dices className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Expandable Fine-Dining Filter Tray (Hidden by default for serene gallery breathing room) */}
        {drawerOpen && (
          <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-5 animate-fade-in">
            <div className="grid min-[680px]:grid-cols-2 gap-5">
              {/* Stage */}
              <div className="space-y-2">
                <div className="text-[11px] tracking-[0.16em] uppercase text-muted">赛段期数</div>
                <div className="flex flex-wrap gap-1.5">
                  {EPISODES.map((ep) => (
                    <button
                      key={ep}
                      onClick={() => onChangeFilters({ episode: ep })}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer border ${
                        filters.episode === ep
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/16 text-[#EBD2A0] [.light_&]:text-[#825E1F]'
                          : 'border-[#D4AF6A]/14 text-secondary hover:border-[#D4AF6A]/40 hover:text-primary'
                      }`}
                    >
                      {ep === 'all' ? '全部赛段' : ep}
                    </button>
                  ))}
                </div>
              </div>

              {/* Faction & Sort */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="text-[11px] tracking-[0.16em] uppercase text-muted">象棋阵营</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', '大厨', '小厨'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => onChangeFilters({ faction: f })}
                        className={`px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer border ${
                          filters.faction === f
                            ? f === '大厨'
                              ? 'border-[#C84038] bg-[#A62B24]/25 text-[#F6BBB4]'
                              : 'border-[#D4AF6A] bg-[#D4AF6A]/16 text-[#EBD2A0] [.light_&]:text-[#825E1F]'
                            : 'border-[#D4AF6A]/14 text-secondary hover:text-primary'
                        }`}
                      >
                        {f === 'all' ? '全阵营' : f === '大厨' ? '红帅 · 大厨' : '黑卒 · 小厨'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] tracking-[0.16em] uppercase text-muted">排序方式</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'default', label: '赛段典藏序' },
                        { id: 'fastest', label: '耗时最短优先' },
                        { id: 'easiest', label: '家庭易复刻优先' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setSortMode(m.id)}
                        className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer border ${
                          sortMode === m.id
                            ? 'border-[#D4AF6A] bg-[#D4AF6A]/16 text-[#EBD2A0] [.light_&]:text-[#825E1F]'
                            : 'border-[#D4AF6A]/14 text-secondary hover:text-primary'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="gold-hairline" />

            <div className="grid min-[680px]:grid-cols-2 gap-5">
              {/* Cuisine */}
              <div className="space-y-2">
                <div className="text-[11px] tracking-[0.16em] uppercase text-muted">风味菜系</div>
                <div className="flex flex-wrap gap-1.5">
                  {CUISINES.map((c) => (
                    <button
                      key={c}
                      onClick={() => onChangeFilters({ cuisine: c })}
                      className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer border ${
                        filters.cuisine === c
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/16 text-[#EBD2A0] [.light_&]:text-[#825E1F]'
                          : 'border-transparent text-secondary hover:text-primary hover:bg-[#D4AF6A]/8'
                      }`}
                    >
                      {c === 'all' ? '全部' : c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="space-y-2">
                <div className="text-[11px] tracking-[0.16em] uppercase text-muted">复刻难度</div>
                <div className="flex flex-wrap gap-1.5">
                  {DIFFICULTIES.map((d) => (
                    <button
                      key={d}
                      onClick={() => onChangeFilters({ difficulty: d })}
                      className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer border ${
                        filters.difficulty === d
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/16 text-[#EBD2A0] [.light_&]:text-[#825E1F]'
                          : 'border-transparent text-secondary hover:text-primary hover:bg-[#D4AF6A]/8'
                      }`}
                    >
                      {d === 'all' ? '全部' : d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quiet Active Filter Strip (Only shown when filtered) */}
        {(hasActiveFilter || sortMode !== 'default') && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <div className="flex items-center gap-2 flex-wrap">
              <span>
                共呈现{' '}
                <strong className="font-num text-[#EBD2A0] [.light_&]:text-[#825E1F]">
                  {filteredDishes.length}
                </strong>{' '}
                道佳肴
              </span>
              {filters.onlyFavorites && <span className="text-[#E37066]">· 我的收藏</span>}
              {filters.onlyOriginals && (
                <span className="text-[#D4AF6A]">· 当前以腾讯视频正片原图呈现</span>
              )}
            </div>
            <button
              onClick={() => {
                onResetFilters()
                setSortMode('default')
              }}
              className="text-[#D4AF6A] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              清除筛选
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredDishes.length === 0 ? (
        <div className="surface-card rounded-2xl p-16 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#D4AF6A]/55 mx-auto" />
          <h3 className="font-display text-xl text-primary tracking-wider">暂未寻得匹配佳肴</h3>
          <p className="text-xs sm:text-sm text-secondary">可放宽筛选条件，或更换食材与主厨关键词</p>
          <button
            onClick={() => {
              onResetFilters()
              setSortMode('default')
            }}
            className="mt-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#DEC084] to-[#B89048] text-[#070605] text-xs font-medium tracking-wider cursor-pointer"
          >
            浏览全部 {dishes.length} 道典藏菜谱
          </button>
        </div>
      ) : (
        /* Spacious Museum-Grade Michelin Gallery Grid */
        <div className="grid grid-cols-1 min-[680px]:grid-cols-2 lg:grid-cols-3 gap-7 min-[680px]:gap-8">
          {filteredDishes.map((dish) => {
            const chef = getChefById(dish.chefId)
            const isFav = favorites.includes(dish.id)
            const totalMin = dish.prepTimeMinutes + dish.cookTimeMinutes
            const isChampion = dish.verdict === '总决赛封神' || dish.verdict === '全场首位晋级'
            const displayImage =
              filters.onlyOriginals && dish.originalImage ? dish.originalImage : dish.image

            return (
              <article
                key={dish.id}
                onClick={() => onSelectDish(dish.id)}
                className="group surface-card rounded-2xl overflow-hidden hover:border-[#D4AF6A]/48 hover:-translate-y-1 active:scale-[0.985] transition-all duration-500 flex flex-col cursor-pointer"
              >
                {/* Pure Unobstructed Fine-Dining Photography */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0D0B09]">
                  <img
                    src={displayImage}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover michelin-photo group-hover:scale-[1.05]"
                  />
                  {/* Subtle Chiaroscuro Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B09]/70 via-transparent to-black/15 pointer-events-none" />

                  {/* Single Quiet Top-Right Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleFavorite(dish.id)
                    }}
                    title={isFav ? '取消收藏' : '收藏食谱'}
                    className={`absolute top-3.5 right-3.5 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                      isFav
                        ? 'bg-[#A62B24] text-white opacity-100'
                        : 'bg-[#070605]/55 text-white/75 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#070605]/85 hover:text-[#EBD2A0]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>

                  {/* Whisper-quiet Broadcast Original indicator ONLY when original mode is active */}
                  {filters.onlyOriginals && dish.originalImage && (
                    <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] tracking-wider bg-[#070605]/75 text-[#EBD2A0] border border-[#D4AF6A]/35 backdrop-blur-md">
                      <Camera className="w-2.5 h-2.5" />
                      节目实拍
                    </span>
                  )}
                </div>

                {/* Airy Editorial Tasting Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.12em]">
                      <span className="text-[#D4AF6A] [.light_&]:text-[#825E1F]">
                        {dish.season === 1 ? 'S1' : 'S2'} · {dish.cuisine}
                      </span>
                      <span
                        className={
                          isChampion
                            ? 'text-[#E37066] [.light_&]:text-[#9E261F] font-medium'
                            : 'text-muted'
                        }
                      >
                        {isChampion ? dish.verdict : (
                          <span className="inline-flex items-center gap-1 font-num">
                            <Clock className="w-3 h-3" />
                            {totalMin} min
                          </span>
                        )}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-[20px] font-semibold text-primary leading-snug tracking-wide group-hover:text-[#EBD2A0] [.light_&]:group-hover:text-[#825E1F] transition-colors line-clamp-1">
                      {dish.name}
                    </h3>

                    <p className="text-xs text-secondary leading-relaxed line-clamp-1">
                      {dish.tagline}
                    </p>
                  </div>

                  {/* Minimal Hairline Footer: Chef Signature */}
                  <div className="pt-3.5 border-t border-[#D4AF6A]/10 flex items-center justify-between gap-3">
                    {chef && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectChef(chef.id)
                        }}
                        className="flex items-center gap-2.5 group/chef text-left min-w-0 cursor-pointer"
                      >
                        {chef.avatar ? (
                          <img
                            src={chef.avatar}
                            alt={chef.name}
                            loading="lazy"
                            className={`w-7 h-7 rounded-full object-cover ring-1 ring-[#D4AF6A]/35 shrink-0 ${
                              chef.avatarPosition === 'top' ? 'object-top' : 'object-center'
                            }`}
                          />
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
                          <div className="text-xs font-medium text-primary/90 group-hover/chef:text-[#EBD2A0] truncate">
                            {chef.name}
                          </div>
                          <div className="text-[10px] text-muted truncate">{chef.restaurant}</div>
                        </div>
                      </button>
                    )}

                    <span className="shrink-0 inline-flex items-center gap-1 text-[11px] tracking-wider text-muted group-hover:text-[#D4AF6A] transition-colors">
                      <span>品鉴</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
