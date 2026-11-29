import React, { useState, useEffect, useRef } from 'react'
import { Timer, Play, Pause, RotateCcw, X, BellRing } from 'lucide-react'
import { CHEFS, DISHES, DUELS, getDishById } from './data'
import { Dish, EpisodeStage, SeasonId, ShoppingItem } from './types/culinary'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTimers, formatTimerSeconds } from './hooks/useTimers'
import { Navbar, AppView } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { DishCatalog, DishFilterState } from './components/DishCatalog'
import { DishDetailModal } from './components/DishDetailModal'
import { CookModeOverlay } from './components/CookModeOverlay'
import { ChefArchive } from './components/ChefArchive'
import { DuelsView } from './components/DuelsView'
import { ShoppingListDrawer } from './components/ShoppingListDrawer'

const INITIAL_FILTERS: DishFilterState = {
  search: '',
  season: 'all',
  episode: 'all',
  faction: 'all',
  cuisine: 'all',
  difficulty: 'all',
  onlyFavorites: false,
  onlyOriginals: false,
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('dishes')
  const [isDark, setIsDark] = useLocalStorage<boolean>('yffs_theme_dark', true)
  const [favorites, setFavorites] = useLocalStorage<string[]>('yffs_favorites', ['s1-01', 's2-18'])
  const [shoppingItems, setShoppingItems] = useLocalStorage<ShoppingItem[]>('yffs_shopping', [])
  const [shoppingOpen, setShoppingOpen] = useState(false)

  const [filters, setFilters] = useState<DishFilterState>(INITIAL_FILTERS)
  const [activeDishId, setActiveDishId] = useState<string | null>(null)
  const [selectedChefId, setSelectedChefId] = useState<string | null>(null)
  const [cookSession, setCookSession] = useState<{ dish: Dish; servings: number } | null>(null)

  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const { timers, startTimer, toggleTimer, resetTimer, removeTimer } = useTimers()

  useEffect(() => {
    const html = document.documentElement
    if (isDark) {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.add('light')
      html.classList.remove('dark')
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#070605' : '#F6F1E8')
    }
  }, [isDark])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !activeDishId &&
        !cookSession
      ) {
        e.preventDefault()
        setActiveView('dishes')
        window.setTimeout(() => {
          searchInputRef.current?.focus()
          searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 60)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeDishId, cookSession])

  const handleToggleFavorite = (dishId: string) => {
    setFavorites((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    )
  }

  const handleAddToShopping = (dish: Dish, servings: number) => {
    const ratio = servings / dish.baseServings
    const newItems: ShoppingItem[] = []
    dish.ingredients.forEach((group, gIdx) => {
      group.items.forEach((item, iIdx) => {
        const scaledVal =
          item.amount === null
            ? '适量'
            : `${
                Number.isInteger(item.amount * ratio)
                  ? item.amount * ratio
                  : item.amount * ratio < 10
                    ? (item.amount * ratio).toFixed(1).replace(/\.0$/, '')
                    : Math.round(item.amount * ratio)
              } ${item.unit}`
        newItems.push({
          id: `${dish.id}-${servings}-${gIdx}-${iIdx}-${Date.now()}`,
          dishId: dish.id,
          dishName: `${dish.name}（${servings}人份）`,
          name: item.name,
          amountText: scaledVal,
          category: group.category,
          checked: false,
        })
      })
    })
    setShoppingItems((prev) => [
      ...prev.filter((i) => i.dishId !== dish.id),
      ...newItems,
    ])
  }

  const handleQuickFilter = (opts: { season?: SeasonId | 'all'; episode?: EpisodeStage | 'all' }) => {
    setActiveView('dishes')
    setFilters({
      ...INITIAL_FILTERS,
      season: opts.season ?? 'all',
      episode: opts.episode ?? 'all',
    })
    window.setTimeout(() => {
      document.getElementById('dish-catalog')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  const activeDish = activeDishId ? getDishById(activeDishId) ?? null : null

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeView={activeView}
        onChangeView={setActiveView}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        shoppingCount={shoppingItems.filter((i) => !i.checked).length}
        onOpenShopping={() => setShoppingOpen(true)}
        favoritesCount={favorites.length}
        onlyFavorites={filters.onlyFavorites}
        onToggleOnlyFavorites={() =>
          setFilters((prev) => ({ ...prev, onlyFavorites: !prev.onlyFavorites }))
        }
        onFocusSearch={() => {
          window.setTimeout(() => {
            searchInputRef.current?.focus()
            searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }, 80)
        }}
      />

      <main className="flex-1">
        {activeView === 'dishes' && (
          <>
            <HeroSection
              totalDishes={DISHES.length}
              totalChefs={CHEFS.length}
              onQuickFilter={handleQuickFilter}
              onOpenDish={setActiveDishId}
            />
            <DishCatalog
              dishes={DISHES}
              filters={filters}
              onChangeFilters={(next) => setFilters((prev) => ({ ...prev, ...next }))}
              onResetFilters={() => setFilters(INITIAL_FILTERS)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectDish={setActiveDishId}
              onSelectChef={(chefId) => {
                setSelectedChefId(chefId)
                setActiveView('chefs')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              searchInputRef={searchInputRef}
            />
          </>
        )}

        {activeView === 'chefs' && (
          <ChefArchive
            chefs={CHEFS}
            selectedChefId={selectedChefId}
            onSelectChef={setSelectedChefId}
            onOpenDish={(dishId) => setActiveDishId(dishId)}
          />
        )}

        {activeView === 'duels' && (
          <DuelsView duels={DUELS} onOpenDish={(dishId) => setActiveDishId(dishId)} />
        )}
      </main>

      {/* Editorial Footer (extra bottom padding on <680px mobile for Bottom Tab Bar) */}
      <footer className="border-t border-[#C9A25B]/15 pt-10 pb-24 min-[680px]:pb-10 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full chess-piece-red flex items-center justify-center font-display text-xs font-bold">
              饭
            </span>
            <div>
              <p className="text-primary font-display font-semibold">
                一饭封神 · 封神食谱典藏馆（第一季 & 第二季全收录）
              </p>
              <p className="mt-0.5">
                {DISHES.length} 道节目高光料理精细家用复刻版 · {CHEFS.length} 位大小厨档案 · 沉浸式掌勺计时系统
              </p>
            </div>
          </div>
          <p className="text-center sm:text-right">
            向每一位热爱灶台与烟火的中国厨师致敬 · 美食视觉素材由即梦AI生成
          </p>
        </div>
      </footer>

      {/* Dish Detail Modal */}
      {activeDish && (
        <DishDetailModal
          dish={activeDish}
          isFavorite={favorites.includes(activeDish.id)}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setActiveDishId(null)}
          onSelectChef={(chefId) => {
            setSelectedChefId(chefId)
            setActiveView('chefs')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          onAddToShopping={handleAddToShopping}
          onStartCookMode={(dish, servings) => {
            setActiveDishId(null)
            setCookSession({ dish, servings })
          }}
          onStartTimer={startTimer}
        />
      )}

      {/* Fullscreen Interactive Cook Mode */}
      {cookSession && (
        <CookModeOverlay
          dish={cookSession.dish}
          servings={cookSession.servings}
          onClose={() => setCookSession(null)}
          onStartTimer={startTimer}
        />
      )}

      {/* Shopping List Drawer */}
      <ShoppingListDrawer
        open={shoppingOpen}
        items={shoppingItems}
        onClose={() => setShoppingOpen(false)}
        onToggleItem={(id) =>
          setShoppingItems((prev) =>
            prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
          )
        }
        onRemoveItem={(id) => setShoppingItems((prev) => prev.filter((i) => i.id !== id))}
        onClearChecked={() => setShoppingItems((prev) => prev.filter((i) => !i.checked))}
        onClearAll={() => setShoppingItems([])}
      />

      {/* Floating Multi-Timer Dock (lifted above bottom tab bar on mobile & above controls in Cook Mode) */}
      {timers.length > 0 && (
        <div
          className={`fixed right-4 z-[70] flex flex-col gap-2 max-w-xs w-[calc(100vw-2rem)] sm:w-full ${
            cookSession ? 'bottom-24' : 'bottom-20 min-[680px]:bottom-4'
          }`}
        >
          {timers.map((timer) => (
            <div
              key={timer.id}
              className={`rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-xl border flex items-center justify-between gap-3 ${
                timer.done
                  ? 'bg-[#B8332A] text-white border-[#F29C95] animate-pulse-soft'
                  : 'bg-[#171411]/95 [.light_&]:bg-[#FFFDF9]/95 text-primary border-[#C9A25B]/45'
              }`}
            >
              <div className="min-w-0">
                <div className="text-[11px] opacity-80 truncate flex items-center gap-1">
                  {timer.done ? (
                    <BellRing className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Timer className="w-3.5 h-3.5 text-[#C9A25B] shrink-0" />
                  )}
                  <span className="truncate">{timer.label}</span>
                </div>
                <div className="font-num text-lg font-bold tracking-wider">
                  {timer.done ? '计时完成！' : formatTimerSeconds(timer.remainingSeconds)}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {!timer.done && (
                  <button
                    onClick={() => toggleTimer(timer.id)}
                    className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                    title={timer.running ? '暂停' : '继续'}
                  >
                    {timer.running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                )}
                <button
                  onClick={() => resetTimer(timer.id)}
                  className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                  title="重置"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => removeTimer(timer.id)}
                  className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                  title="关闭"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
