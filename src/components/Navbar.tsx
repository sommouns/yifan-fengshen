import React, { useEffect, useRef, useState } from 'react'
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
  Maximize2,
  Minimize2,
  Smartphone,
  X,
} from 'lucide-react'

export type AppView = 'dishes' | 'chefs' | 'duels'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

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
  const [headerHidden, setHeaderHidden] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [canFullscreen, setCanFullscreen] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showInstallGuide, setShowInstallGuide] = useState(false)
  const lastScrollY = useRef(0)

  // Detect standalone PWA mode, Fullscreen API support, and native install prompt
  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    setIsStandalone(standalone)
    setCanFullscreen(
      typeof document.documentElement.requestFullscreen === 'function' &&
        document.fullscreenEnabled !== false
    )

    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e as BeforeInstallPromptEvent)
    }
    const onAppInstalled = () => {
      setIsStandalone(true)
      setInstallPrompt(null)
      setShowInstallGuide(false)
    }

    document.addEventListener('fullscreenchange', onFsChange)
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onAppInstalled)
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange)
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onAppInstalled)
    }
  }, [])

  // Auto-hide web header on scroll-down on narrow mobile (<680px) to avoid double-header with browser bar
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 680) {
        setHeaderHidden(false)
        return
      }
      const y = window.scrollY
      if (y > 80 && y > lastScrollY.current + 8) {
        setHeaderHidden(true)
      } else if (y < lastScrollY.current - 6 || y <= 40) {
        setHeaderHidden(false)
      }
      lastScrollY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      setShowInstallGuide(true)
    }
  }

  const handleInstallClick = async () => {
    if (installPrompt) {
      await installPrompt.prompt()
      await installPrompt.userChoice
      setInstallPrompt(null)
      return
    }
    setShowInstallGuide(true)
  }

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
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-2xl border-b border-[#D4AF6A]/15 bg-[#070605]/88 [.light_&]:bg-[#F6F1E8]/92 pt-safe transition-transform duration-300 ${
          headerHidden ? '-translate-y-full min-[680px]:translate-y-0' : 'translate-y-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-14 min-[680px]:h-16 flex items-center justify-between gap-2">
            {/* Brand Logo + Back to Hub */}
            <div className="flex items-center gap-2 min-w-0">
              <a
                href="https://sommouns.github.io/"
                title="返回个人主页导航"
                className="p-1.5 rounded-full border border-[#D4AF6A]/20 text-muted hover:text-[#D4AF6A] hover:border-[#D4AF6A]/50 transition-colors shrink-0"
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
            <nav className="hidden min-[680px]:flex items-center gap-1 bg-[#141210]/90 [.light_&]:bg-[#EAE2D3]/85 p-1 rounded-full border border-[#D4AF6A]/18">
              {navItems.map((item) => {
                const active = activeView === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => onChangeView(item.id)}
                    className={`flex items-center gap-1.5 px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#DEC084] to-[#B89048] text-[#070605] shadow-md shadow-[#D4AF6A]/20'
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
                className="flex items-center gap-1.5 p-2 min-[680px]:px-2.5 min-[680px]:py-1.5 rounded-full text-xs text-secondary hover:text-primary border border-[#D4AF6A]/20 hover:border-[#D4AF6A]/45 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4 min-[680px]:w-3.5 min-[680px]:h-3.5 text-[#D4AF6A]" />
                <span className="hidden xl:inline">搜索</span>
                <kbd className="hidden xl:inline text-[10px] px-1 rounded bg-[#D4AF6A]/15 text-[#D4AF6A] font-num">
                  /
                </kbd>
              </button>

              {/* One-Tap Fullscreen (hides Android/Foldable browser bar immediately) */}
              {canFullscreen && !isStandalone && (
                <button
                  onClick={handleToggleFullscreen}
                  title={isFullscreen ? '退出全屏' : '一键全屏（隐藏浏览器顶栏）'}
                  className={`p-2 rounded-full border transition-colors cursor-pointer shrink-0 ${
                    isFullscreen
                      ? 'border-[#D4AF6A] bg-[#D4AF6A]/18 text-[#EBD2A0]'
                      : 'border-[#D4AF6A]/20 text-secondary hover:text-[#D4AF6A] hover:border-[#D4AF6A]/45'
                  }`}
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              )}

              {/* Install as Borderless Standalone App (hidden once installed) */}
              {!isStandalone && (
                <button
                  onClick={handleInstallClick}
                  title="添加到主屏幕（无浏览器顶栏）"
                  className="p-2 rounded-full border border-[#D4AF6A]/28 bg-[#D4AF6A]/10 text-[#EBD2A0] [.light_&]:text-[#825E1F] hover:bg-[#D4AF6A]/20 transition-colors cursor-pointer shrink-0"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              )}

              {/* Favorites & Shopping on Foldable (>=680px) & Desktop */}
              <button
                onClick={() => {
                  onChangeView('dishes')
                  onToggleOnlyFavorites()
                }}
                title="我的收藏菜谱"
                className={`hidden min-[680px]:flex relative p-2 rounded-full border transition-all cursor-pointer shrink-0 ${
                  onlyFavorites
                    ? 'border-[#B8332A] bg-[#B8332A]/15 text-[#E35D52]'
                    : 'border-[#D4AF6A]/20 text-secondary hover:text-primary hover:border-[#D4AF6A]/45'
                }`}
              >
                <Heart className={`w-4 h-4 ${onlyFavorites ? 'fill-current' : ''}`} />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#A62B24] text-white text-[10px] font-num flex items-center justify-center">
                    {favoritesCount}
                  </span>
                )}
              </button>

              <button
                onClick={onOpenShopping}
                title="买菜备料清单"
                className="hidden min-[680px]:flex relative items-center gap-1.5 px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 hover:bg-[#D4AF6A]/20 text-[#EBD2A0] [.light_&]:text-[#825E1F] transition-all cursor-pointer shrink-0 whitespace-nowrap"
              >
                <ShoppingBasket className="w-4 h-4 shrink-0" />
                <span className="hidden lg:inline text-xs font-medium">买菜清单</span>
                {shoppingCount > 0 && (
                  <span className="min-w-4 h-4 px-1 rounded-full bg-[#D4AF6A] text-[#070605] text-[10px] font-bold font-num flex items-center justify-center">
                    {shoppingCount}
                  </span>
                )}
              </button>

              <button
                onClick={onToggleTheme}
                title={isDark ? '切换宣纸雅白日间模式' : '切换墨玉黑金暗夜模式'}
                className="p-2 rounded-full border border-[#D4AF6A]/20 text-secondary hover:text-[#D4AF6A] hover:border-[#D4AF6A]/45 transition-colors cursor-pointer shrink-0"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Borderless Standalone App Install Guide Sheet */}
      {showInstallGuide && (
        <div
          className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={() => setShowInstallGuide(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md surface-elevated rounded-3xl p-6 space-y-4 shadow-2xl border border-[#D4AF6A]/30"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl chess-piece-red flex items-center justify-center font-display text-base font-bold">
                  饭
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-primary">
                    去掉浏览器顶栏 · 像原生 App 打开
                  </h3>
                  <p className="text-[11px] text-muted">添加到手机主屏幕后全屏无地址栏运行</p>
                </div>
              </div>
              <button
                onClick={() => setShowInstallGuide(false)}
                className="p-1.5 rounded-full border border-[#D4AF6A]/25 text-secondary hover:text-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-secondary leading-relaxed">
              <div className="surface-card rounded-xl p-3.5 space-y-1">
                <div className="font-semibold text-[#EBD2A0] [.light_&]:text-[#825E1F]">
                  安卓 / 折叠屏（Chrome · Edge · 华为/小米/OPPO/vivo）
                </div>
                <p>
                  点击浏览器菜单（右上角或底部 <strong>⋮ / ≡</strong>）→ 选择
                  <strong>「安装应用」</strong>或<strong>「添加到主屏幕」</strong>；也可直接点页面右上角
                  <strong>全屏图标 ⛶</strong> 立即隐藏地址栏。
                </p>
              </div>
              <div className="surface-card rounded-xl p-3.5 space-y-1">
                <div className="font-semibold text-[#EBD2A0] [.light_&]:text-[#825E1F]">
                  iPhone / iPad（Safari 浏览器）
                </div>
                <p>
                  点击底部<strong>「分享」按钮 ↑</strong> → 向下滑选择
                  <strong>「添加到主屏幕」</strong>，从桌面图标打开即可彻底去掉 Safari 地址栏。
                </p>
              </div>
              <div className="surface-card rounded-xl p-3.5 space-y-1">
                <div className="font-semibold text-[#EBD2A0] [.light_&]:text-[#825E1F]">
                  微信内打开的用户
                </div>
                <p>
                  点右上角 <strong>···</strong> → 选择<strong>「在默认浏览器打开」</strong>后再添加到主屏幕即可。
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowInstallGuide(false)}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#DEC084] to-[#B89048] text-[#070605] cursor-pointer"
            >
              知道了
            </button>
          </div>
        </div>
      )}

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
            className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl active:scale-95 transition-all cursor-pointer ${
              onlyFavorites
                ? 'text-[#E37066] font-medium'
                : 'text-muted hover:text-primary'
            }`}
          >
            <div className="relative">
              <Heart className={`w-4 h-4 ${onlyFavorites ? 'fill-current' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-3.5 h-3.5 px-1 rounded-full bg-[#A62B24] text-white text-[9px] font-num flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight tracking-wide">收藏</span>
          </button>

          <button
            onClick={onOpenShopping}
            className="relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-muted hover:text-[#EBD2A0] active:scale-95 transition-all cursor-pointer"
          >
            <div className="relative">
              <ShoppingBasket className="w-4 h-4" />
              {shoppingCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-3.5 h-3.5 px-1 rounded-full bg-[#D4AF6A] text-[#070605] text-[9px] font-bold font-num flex items-center justify-center">
                  {shoppingCount}
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight tracking-wide">清单</span>
          </button>
        </div>
      </nav>
    </>
  )
}
