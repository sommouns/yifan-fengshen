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
  Home,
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
  const navItems: { id: AppView; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    {
      id: 'dishes',
      label: '封神菜谱',
      shortLabel: '菜谱',
      icon: <UtensilsCrossed className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'chefs',
      label: '百厨棋局',
      shortLabel: '百厨',
      icon: <Users className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'duels',
      label: '巅峰对决',
      shortLabel: '对决',
      icon: <Swords className="w-4 h-4 shrink-0" />,
    },
  ]

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-2xl border-b border-[#D4AF6A]/15 bg-[#070605]/88 [.light_&]:bg-[#F6F1E8]/92 pt-safe transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-14 min-[680px]:h-16 flex items-center justify-between gap-2">
            {/* Brand Logo + Back to Hub */}
            <div className="flex items-center gap-2 min-w-0">
              <a
                href="https://sommouns.github.io/"
                title="返回个人主页导航"
                className="p-1.5 rounded-full border border-[#C9A25B]/20 text-muted hover:text-[#C9A25B] hover:border-[#C9A25B]/50 transition-colors shrink-0"
              >
                <Home className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => {
                  onChangeView('dishes')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="flex items-center gap-2 group text-left shrink-0 cursor-pointer"
              >
                <div className="w-8 h-8 min-[680px]:w-9 min-[680px]:h-9 rounded-full chess-piece-red flex items-center justify-center font-display text-sm min-[680px]:text-base font-bold tracking-tight transition-transform group-hover:scale-105 shrink-0">
                  饭
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-base min-[680px]:text-lg lg:text-xl font-bold tracking-wider text-primary whitespace-nowrap">
                      一饭封神
                    </span>
                    <span className="hidden xl:inline-block text-[10px] px-1.5 py-0.5 rounded seal-stamp font-medium whitespace-nowrap">
                      一二季全录
                    </span>
                  </div>
                  <p className="text-[10px] tracking-[0.18em] text-muted uppercase hidden lg:block">
                    CHEF OF CHINA · CULINARY ARCHIVE
                  </p>
                </div>
              </button>
            </div>

            {/* Foldable Inner-Screen (>=680px) & Desktop Center Navigation */}
            <nav className="hidden min-[680px]:flex items-center gap-1 bg-[#191613]/85 [.light_&]:bg-[#EAE2D3]/85 p-1 rounded-full border border-[#C9A25B]/18">
              {navItems.map((item) => {
                const active = activeView === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => onChangeView(item.id)}
                    className={`flex items-center gap-1.5 px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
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

            {/* Right Action Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  onChangeView('dishes')
                  onFocusSearch()
                }}
                title="搜索菜品、厨师或食材 (/)"
                className="flex items-center gap-1.5 p-2 min-[680px]:px-3 min-[680px]:py-1.5 rounded-full text-xs text-secondary hover:text-primary border border-[#C9A25B]/20 hover:border-[#C9A25B]/45 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4 min-[680px]:w-3.5 min-[680px]:h-3.5 text-[#C9A25B]" />
                <span className="hidden xl:inline">搜索</span>
                <kbd className="hidden xl:inline text-[10px] px-1 rounded bg-[#C9A25B]/15 text-[#C9A25B] font-num">
                  /
                </kbd>
              </button>

              {/* Hide Favorites & Shopping from top bar on <680px mobile since they live in the ergonomic Bottom Tab Bar */}
              <button
                onClick={() => {
                  onChangeView('dishes')
                  onToggleOnlyFavorites()
                }}
                title="我的收藏菜谱"
                className={`hidden min-[680px]:flex relative p-2 rounded-full border transition-all cursor-pointer shrink-0 ${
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
                className="hidden min-[680px]:flex relative items-center gap-1.5 px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-full border border-[#C9A25B]/30 bg-[#C9A25B]/10 hover:bg-[#C9A25B]/20 text-[#E4C88E] [.light_&]:text-[#8A6522] transition-all cursor-pointer shrink-0 whitespace-nowrap"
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
        </div>
      </header>

      {/* Native-Style Mobile Portrait Bottom Tab Bar (< 680px only; Obsidian-and-Gold Glass Dock) */}
      <nav
        aria-label="移动端底部导航"
        className="min-[680px]:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#D4AF6A]/18 bg-[#070605]/94 [.light_&]:bg-[#FAF6EE]/96 backdrop-blur-2xl pb-safe"
      >
        <div className="grid grid-cols-5 max-w-md mx-auto pt-2 pb-0.5 px-1.5">
          {navItems.map((item) => {
            const active = activeView === item.id && !(item.id === 'dishes' && onlyFavorites)
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'dishes' && onlyFavorites) {
                    onToggleOnlyFavorites()
                  }
                  onChangeView(item.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl active:scale-95 transition-all cursor-pointer ${
                  active
                    ? 'text-[#EBD2A0] [.light_&]:text-[#825E1F] font-medium'
                    : 'text-muted hover:text-primary'
                }`}
              >
                {active && (
                  <span className="absolute -top-1 w-4 h-[2px] rounded-full bg-[#D4AF6A]" />
                )}
                {item.icon}
                <span className="text-[10px] leading-tight tracking-wide">{item.shortLabel}</span>
              </button>
            )
          })}

          <button
            onClick={() => {
              onChangeView('dishes')
              onToggleOnlyFavorites()
            }}
            className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
              onlyFavorites
                ? 'text-[#E35D52] font-semibold'
                : 'text-muted hover:text-primary'
            }`}
          >
            <div className="relative">
              <Heart className={`w-4 h-4 ${onlyFavorites ? 'fill-current' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-3.5 h-3.5 px-1 rounded-full bg-[#B8332A] text-white text-[9px] font-num flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight">收藏</span>
          </button>

          <button
            onClick={onOpenShopping}
            className="relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-muted hover:text-[#E4C88E] transition-colors cursor-pointer"
          >
            <div className="relative">
              <ShoppingBasket className="w-4 h-4" />
              {shoppingCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-3.5 h-3.5 px-1 rounded-full bg-[#C9A25B] text-[#0E0C0A] text-[9px] font-bold font-num flex items-center justify-center">
                  {shoppingCount}
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight">清单</span>
          </button>
        </div>
      </nav>
    </>
  )
}
