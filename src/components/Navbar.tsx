import React from 'react'
import {
  UtensilsCrossed,
  Users,
  Swords,
  ShoppingBasket,
  Sun,
  Moon,
  Heart,
  Search,
} from 'lucide-react'

export type AppView = 'dishes' | 'chefs' | 'duels'

interface NavbarProps {
  activeView: AppView
  onChangeView: (view: AppView) => void
  isDark: boolean
  onToggleTheme: () => void
  shoppingCount: number
  onOpenShopping: () => void
  favoritesCount: number
  onlyFavorites: boolean
  onToggleOnlyFavorites: () => void
  onFocusSearch: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onChangeView,
  isDark,
  onToggleTheme,
  shoppingCount,
  onOpenShopping,
  favoritesCount,
  onlyFavorites,
  onToggleOnlyFavorites,
  onFocusSearch,
}) => {
  const navItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'dishes', label: '封神菜谱', icon: <UtensilsCrossed className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> },
    { id: 'chefs', label: '百厨棋局', icon: <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> },
    { id: 'duels', label: '巅峰对决', icon: <Swords className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> },
  ]

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl border-b border-[#C9A25B]/20 bg-[#0C0B0A]/90 [.light_&]:bg-[#F6F1E7]/92 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            onClick={() => {
              onChangeView('dishes')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 group text-left shrink-0 cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full chess-piece-red flex items-center justify-center font-display text-base sm:text-lg font-bold tracking-tight transition-transform group-hover:scale-105 shrink-0">
              饭
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-display text-base sm:text-xl font-bold tracking-wider text-primary whitespace-nowrap">
                  一饭封神
                </span>
                <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded seal-stamp font-medium whitespace-nowrap">
                  一二季全录
                </span>
              </div>
              <p className="text-[10px] tracking-[0.18em] text-muted uppercase hidden lg:block">
                CHEF OF CHINA · CULINARY ARCHIVE
              </p>
            </div>
          </button>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#191613]/85 [.light_&]:bg-[#EAE2D3]/85 p-1 rounded-full border border-[#C9A25B]/18">
            {navItems.map((item) => {
              const active = activeView === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeView(item.id)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#C9A25B] to-[#A9823C] text-[#0E0C0A] shadow-md shadow-[#C9A25B]/20'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => {
                onChangeView('dishes')
                onFocusSearch()
              }}
              title="搜索菜品、厨师或食材 (/)"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-secondary hover:text-primary border border-[#C9A25B]/20 hover:border-[#C9A25B]/45 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-[#C9A25B]" />
              <span>搜索</span>
              <kbd className="text-[10px] px-1 rounded bg-[#C9A25B]/15 text-[#C9A25B] font-num">
                /
              </kbd>
            </button>

            <button
              onClick={() => {
                onChangeView('dishes')
                onToggleOnlyFavorites()
              }}
              title="我的收藏菜谱"
              className={`relative p-2 rounded-full border transition-all cursor-pointer shrink-0 ${
                onlyFavorites
                  ? 'border-[#B8332A] bg-[#B8332A]/15 text-[#E35D52]'
                  : 'border-[#C9A25B]/20 text-secondary hover:text-primary hover:border-[#C9A25B]/45'
              }`}
            >
              <Heart className={`w-4 h-4 ${onlyFavorites ? 'fill-current' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#B8332A] text-white text-[10px] font-num flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenShopping}
              title="买菜备料清单"
              className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border border-[#C9A25B]/30 bg-[#C9A25B]/10 hover:bg-[#C9A25B]/20 text-[#E4C88E] [.light_&]:text-[#8A6522] transition-all cursor-pointer shrink-0 whitespace-nowrap"
            >
              <ShoppingBasket className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline text-xs font-medium">买菜清单</span>
              {shoppingCount > 0 && (
                <span className="min-w-4 h-4 px-1 rounded-full bg-[#C9A25B] text-[#0E0C0A] text-[10px] font-bold font-num flex items-center justify-center">
                  {shoppingCount}
                </span>
              )}
            </button>

            <button
              onClick={onToggleTheme}
              title={isDark ? '切换宣纸雅白日间模式' : '切换墨玉黑金暗夜模式'}
              className="p-2 rounded-full border border-[#C9A25B]/20 text-secondary hover:text-[#C9A25B] hover:border-[#C9A25B]/45 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Second Row Navigation (zero wrapping, zero horizontal overflow) */}
        <nav className="md:hidden pb-2.5 grid grid-cols-3 gap-1.5">
          {navItems.map((item) => {
            const active = activeView === item.id
            return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? 'bg-gradient-to-r from-[#C9A25B] to-[#A9823C] text-[#0E0C0A] border-transparent shadow-sm'
                    : 'bg-[#191613]/70 [.light_&]:bg-[#EAE2D3]/75 text-secondary border-[#C9A25B]/18'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
