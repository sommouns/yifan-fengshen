import React, { useState, useEffect } from 'react'
import {
  X,
  Heart,
  Clock,
  Flame,
  ShoppingBasket,
  ChefHat,
  Play,
  CheckCircle2,
  Circle,
  Sparkles,
  Utensils,
  AlertCircle,
  Eye,
  Timer,
  Check,
  Award,
  Camera,
} from 'lucide-react'
import { Dish } from '../types/culinary'
import { getChefById } from '../data'

interface DishDetailModalProps {
  dish: Dish
  isFavorite: boolean
  onToggleFavorite: (dishId: string) => void
  onClose: () => void
  onSelectChef: (chefId: string) => void
  onAddToShopping: (dish: Dish, servings: number) => void
  onStartCookMode: (dish: Dish, servings: number) => void
  onStartTimer: (id: string, label: string, minutes: number) => void
}

function formatScaledAmount(amount: number | null, ratio: number): string {
  if (amount === null) return '适量'
  const scaled = amount * ratio
  if (Number.isInteger(scaled)) return String(scaled)
  return scaled < 10 ? scaled.toFixed(1).replace(/\.0$/, '') : String(Math.round(scaled))
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  isFavorite,
  onToggleFavorite,
  onClose,
  onSelectChef,
  onAddToShopping,
  onStartCookMode,
  onStartTimer,
}) => {
  const chef = getChefById(dish.chefId)
  const [servings, setServings] = useState(dish.baseServings)
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({})
  const [addedToast, setAddedToast] = useState(false)
  const [imageMode, setImageMode] = useState<'original' | 'ai'>(
    dish.originalImage ? 'original' : 'ai'
  )

  useEffect(() => {
    setServings(dish.baseServings)
    setCheckedIngredients({})
    setImageMode(dish.originalImage ? 'original' : 'ai')
  }, [dish.id, dish.baseServings, dish.originalImage])

  const activeHeroImage =
    imageMode === 'original' && dish.originalImage ? dish.originalImage : dish.aiImage ?? dish.image

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const ratio = servings / dish.baseServings

  const toggleIngredient = (key: string) => {
    setCheckedIngredients((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleAddShopping = () => {
    onAddToShopping(dish, servings)
    setAddedToast(true)
    window.setTimeout(() => setAddedToast(false), 2200)
  }

  const flavorLabels: { key: keyof Dish['flavorProfile']; label: string; color: string }[] = [
    { key: 'umami', label: '鲜 Umami', color: 'from-[#E4C88E] to-[#C9A25B]' },
    { key: 'aroma', label: '香 Aroma', color: 'from-[#D4A657] to-[#A6792C]' },
    { key: 'spicy', label: '辣 Spicy', color: 'from-[#E35D52] to-[#B8332A]' },
    { key: 'tangy', label: '酸 Tangy', color: 'from-[#88B87E] to-[#56894D]' },
    { key: 'rich', label: '醇 Rich', color: 'from-[#C98B5B] to-[#8F5328]' },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl h-full sm:h-[92vh] surface-elevated sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl shadow-black/60"
      >
        {/* Dedicated Top Bar (never overlaps scrolled content or gram quantities) */}
        <div className="shrink-0 h-13 px-4 sm:px-6 border-b border-[#C9A25B]/15 bg-[#171411]/95 [.light_&]:bg-[#FFFDF9]/95 flex items-center justify-between gap-3 z-20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#B8332A] text-white shrink-0">
              {dish.season === 1 ? '第一季' : '第二季'}
            </span>
            <span className="font-display text-sm sm:text-base font-bold text-primary truncate">
              {dish.name}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleFavorite(dish.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-[#B8332A] border-[#E35D52] text-white'
                  : 'border-[#C9A25B]/30 text-secondary hover:text-primary hover:border-[#C9A25B]/60'
              }`}
              title={isFavorite ? '取消收藏' : '收藏菜谱'}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? '已收藏' : '收藏'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-[#C9A25B]/25 text-secondary hover:text-primary hover:border-[#C9A25B]/60 transition-all cursor-pointer"
              title="关闭 (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Editorial Hero Image (balanced height for mobile & square foldable inner screens) */}
          <div className="relative h-64 min-[680px]:h-68 lg:h-80 bg-[#14110E]">
            <img
              src={activeHeroImage}
              alt={dish.name}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171411] via-[#171411]/45 to-black/25 [.light_&]:from-[#FFFDF9] [.light_&]:via-[#FFFDF9]/35" />

            {/* Dual-View Switcher: Original Show Frame vs AI Studio Recreation */}
            <div className="absolute top-3 left-4 right-4 sm:top-4 sm:left-8 sm:right-8 flex items-center justify-end sm:justify-between gap-2 z-10">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0C0B0A]/75 backdrop-blur-md text-white/90 border border-white/15">
                {imageMode === 'original' && dish.originalImage ? (
                  <>
                    <Camera className="w-3 h-3 text-emerald-300" />
                    <span>{dish.originalSource ?? '腾讯视频《一饭封神》正片实拍'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3 h-3 text-[#E4C88E]" />
                    <span>AI 高清棚拍复刻图</span>
                  </>
                )}
              </span>

              {dish.originalImage && dish.aiImage && (
                <div className="inline-flex items-center p-0.5 rounded-full bg-[#0C0B0A]/82 backdrop-blur-md border border-[#C9A25B]/40 shadow-lg">
                  <button
                    onClick={() => setImageMode('original')}
                    className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      imageMode === 'original'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Camera className="w-3 h-3" />
                    <span>节目原图</span>
                  </button>
                  <button
                    onClick={() => setImageMode('ai')}
                    className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      imageMode === 'ai'
                        ? 'bg-[#C9A25B] text-[#0C0B0A] shadow'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI 复刻</span>
                  </button>
                </div>
              )}
            </div>

            <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#B8332A] text-white">
                  {dish.verdict}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs bg-[#0C0B0A]/80 text-[#E4C88E] border border-[#C9A25B]/40">
                  {dish.episodeDetail}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs bg-[#0C0B0A]/75 text-white/90">
                  {dish.cuisine} · {dish.difficulty}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-primary leading-tight">
                {dish.name}
              </h2>
              <p className="text-xs sm:text-sm text-secondary mt-1 tracking-wide italic">
                {dish.englishName}
              </p>
            </div>
          </div>

          <div className="px-5 sm:px-8 pb-10 space-y-8">
            {/* Quick Meta Bar + Chef Link + Cook Mode CTA */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 pb-5 border-b border-[#C9A25B]/15">
              {chef && (
                <button
                  onClick={() => {
                    onClose()
                    onSelectChef(chef.id)
                  }}
                  className="flex items-center gap-3 text-left group cursor-pointer"
                >
                  {chef.avatar ? (
                    <div className="relative w-13 h-13 shrink-0">
                      <img
                        src={chef.avatar}
                        alt={chef.name}
                        className={`w-13 h-13 rounded-full object-cover ring-2 ${
                          chef.avatarPosition === 'top' ? 'object-top' : 'object-center'
                        } ${
                          chef.faction === '大厨' ? 'ring-[#B8332A]/80' : 'ring-[#C9A25B]/75'
                        }`}
                      />
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center font-display text-[10px] font-bold ${
                          chef.faction === '大厨' ? 'chess-piece-red' : 'chess-piece-black'
                        }`}
                      >
                        {chef.chessPiece}
                      </span>
                    </div>
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-display text-xl font-bold shrink-0 ${
                        chef.faction === '大厨' ? 'chess-piece-red' : 'chess-piece-black'
                      }`}
                    >
                      {chef.chessPiece}
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display text-lg font-bold text-primary group-hover:text-[#C9A25B] transition-colors">
                        {chef.name}
                      </span>
                      {chef.nickname && (
                        <span className="text-xs px-2 py-0.5 rounded-full gold-stamp">
                          {chef.nickname}
                        </span>
                      )}
                      <span className="text-xs text-muted">· {chef.rankBadge}</span>
                    </div>
                    <p className="text-xs text-secondary mt-0.5">
                      {chef.restaurant} · 点击查看主厨档案与全部作品 →
                    </p>
                  </div>
                </button>
              )}

              <div className="hidden min-[680px]:flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleAddShopping}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-[#C9A25B]/45 bg-[#C9A25B]/10 hover:bg-[#C9A25B]/20 text-[#E4C88E] [.light_&]:text-[#8A6522] transition-all cursor-pointer"
                >
                  {addedToast ? <Check className="w-4 h-4 text-emerald-400" /> : <ShoppingBasket className="w-4 h-4" />}
                  <span>{addedToast ? '已加入买菜清单！' : `加入买菜清单 (${servings}人份)`}</span>
                </button>

                <button
                  onClick={() => onStartCookMode(dish, servings)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#C9A25B] to-[#A67E36] text-[#0C0B0A] hover:brightness-110 shadow-lg shadow-[#C9A25B]/25 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>进入沉浸式掌勺模式</span>
                </button>
              </div>
            </div>

            {/* Key Stats Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="surface-card rounded-xl p-3.5">
                <div className="text-[11px] text-muted flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#C9A25B]" /> 备料耗时
                </div>
                <div className="font-num text-lg font-semibold text-primary mt-1">
                  {dish.prepTimeMinutes} <span className="text-xs font-normal text-secondary">分钟</span>
                </div>
              </div>
              <div className="surface-card rounded-xl p-3.5">
                <div className="text-[11px] text-muted flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#E35D52]" /> 烹制耗时
                </div>
                <div className="font-num text-lg font-semibold text-primary mt-1">
                  {dish.cookTimeMinutes} <span className="text-xs font-normal text-secondary">分钟</span>
                </div>
              </div>
              <div className="surface-card rounded-xl p-3.5">
                <div className="text-[11px] text-muted flex items-center gap-1">
                  <ChefHat className="w-3.5 h-3.5 text-[#C9A25B]" /> 复刻难度
                </div>
                <div className="text-base font-semibold text-primary mt-1">{dish.difficulty}</div>
              </div>
              <div className="surface-card rounded-xl p-3.5">
                <div className="text-[11px] text-muted flex items-center gap-1">
                  <Utensils className="w-3.5 h-3.5 text-[#C9A25B]" /> 精细步骤
                </div>
                <div className="font-num text-lg font-semibold text-primary mt-1">
                  {dish.steps.length} <span className="text-xs font-normal text-secondary">大核心阶段</span>
                </div>
              </div>
            </div>

            {/* Dish Story & Flavor Profile (2-pane on Foldable >=680px & Desktop) */}
            <div className="grid min-[680px]:grid-cols-12 gap-5 min-[680px]:gap-7">
              <div className="min-[680px]:col-span-6 lg:col-span-7 surface-card rounded-2xl p-4 sm:p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-[#E4C88E] [.light_&]:text-[#8A6522] flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  赛场典故与风味逻辑
                </h3>
                <p className="text-sm text-secondary leading-relaxed">{dish.story}</p>
              </div>

              <div className="min-[680px]:col-span-6 lg:col-span-5 surface-card rounded-2xl p-4 sm:p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-[#E4C88E] [.light_&]:text-[#8A6522]">
                  五味平衡图谱 (Balance)
                </h3>
                <div className="space-y-2.5">
                  {flavorLabels.map((fl) => {
                    const val = dish.flavorProfile[fl.key]
                    return (
                      <div key={fl.key} className="flex items-center gap-3 text-xs">
                        <span className="w-20 text-secondary shrink-0">{fl.label}</span>
                        <div className="flex-1 h-2 rounded-full bg-[#C9A25B]/12 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${fl.color}`}
                            style={{ width: `${(val / 5) * 100}%` }}
                          />
                        </div>
                        <span className="font-num w-6 text-right text-primary font-medium">
                          {val}/5
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Judge Reviews */}
            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-primary flex items-center gap-2">
                <Award className="w-5 h-5 text-[#C9A25B]" />
                评审团原声级点评
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {dish.judgeReviews.map((review, idx) => (
                  <div
                    key={idx}
                    className="surface-card rounded-2xl p-4 border-l-2 border-l-[#C9A25B] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-primary">
                        {review.judge}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#C9A25B]/12 text-[#C9A25B] [.light_&]:text-[#8A6522]">
                        {review.dimension}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                      “{review.comment}”
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Foldable Book-Spread Layout (>=680px): Left Page = Ingredients, Right Page = Steps */}
            <div className="fold-spread-grid space-y-8 min-[680px]:space-y-0">
              {/* Ingredients with Dynamic Serving Scaler */}
              <div className="space-y-4 min-[680px]:sticky min-[680px]:top-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-primary">
                      精准克重配料表
                    </h3>
                    <p className="text-xs text-muted mt-0.5">
                      点击食材勾选备料 · 切换份量自动换算
                    </p>
                  </div>

                  <div className="flex items-center gap-1 bg-[#0E0C0A]/70 [.light_&]:bg-[#EAE2D3] p-1 rounded-xl border border-[#C9A25B]/25">
                    {[1, 2, 4, 6].map((n) => (
                      <button
                        key={n}
                        onClick={() => setServings(n)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-num font-medium transition-all cursor-pointer ${
                          servings === n
                            ? 'bg-[#C9A25B] text-[#0C0B0A]'
                            : 'text-secondary hover:text-primary'
                        }`}
                      >
                        {n}人
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {dish.ingredients.map((group, gIdx) => (
                    <div key={gIdx} className="surface-card rounded-2xl p-4 space-y-2.5">
                      <h4 className="text-xs font-semibold tracking-wider uppercase text-[#C9A25B] [.light_&]:text-[#8A6522] pb-2 border-b border-[#C9A25B]/15">
                        {group.category}
                      </h4>
                      <ul className="space-y-2">
                        {group.items.map((item, iIdx) => {
                          const key = `${gIdx}-${iIdx}`
                          const checked = !!checkedIngredients[key]
                          return (
                            <li key={key}>
                              <button
                                onClick={() => toggleIngredient(key)}
                                className="w-full flex items-start justify-between gap-3 text-left py-1 rounded-lg hover:bg-[#C9A25B]/8 px-1.5 -mx-1.5 transition-colors cursor-pointer"
                              >
                                <div className="flex items-start gap-2.5 min-w-0">
                                  {checked ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#C9A25B] shrink-0 mt-0.5" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-muted shrink-0 mt-0.5" />
                                  )}
                                  <div className="min-w-0">
                                    <span
                                      className={`text-sm ${
                                        checked ? 'line-through text-muted' : 'text-primary'
                                      }`}
                                    >
                                      {item.name}
                                    </span>
                                    {item.note && (
                                      <p className="text-[11px] text-muted mt-0.5">{item.note}</p>
                                    )}
                                  </div>
                                </div>
                                <span className="font-num text-xs sm:text-sm font-semibold text-[#E4C88E] [.light_&]:text-[#8A6522] shrink-0">
                                  {formatScaledAmount(item.amount, ratio)}
                                  {item.amount !== null ? ` ${item.unit}` : ''}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Chef Protocol */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-primary">
                      保姆级复刻工艺详录
                    </h3>
                    <p className="text-xs text-muted mt-0.5">
                      精确标注火候、感官判据与避坑核心 · 点击时长即刻倒计时
                    </p>
                  </div>
                </div>

              <div className="space-y-4">
                {dish.steps.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="surface-card rounded-2xl p-5 space-y-3.5 relative overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A25B] to-[#98722B] text-[#0C0B0A] font-num font-bold text-sm flex items-center justify-center shrink-0">
                          {String(step.stepNumber).padStart(2, '0')}
                        </span>
                        <div>
                          <span className="text-[11px] font-medium text-[#C9A25B] [.light_&]:text-[#8A6522] tracking-wider">
                            {step.phase}
                          </span>
                          <h4 className="font-display text-base sm:text-lg font-bold text-primary">
                            {step.title}
                          </h4>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-[#B8332A]/15 text-[#F29C95] [.light_&]:text-[#A62820] border border-[#B8332A]/30">
                          <Flame className="w-3.5 h-3.5" />
                          {step.heatLevel}
                        </span>
                        {step.durationMinutes && (
                          <button
                            onClick={() =>
                              onStartTimer(
                                `${dish.id}-step-${step.stepNumber}`,
                                `${dish.name} · 步骤${step.stepNumber}`,
                                step.durationMinutes!
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-num bg-[#C9A25B]/15 hover:bg-[#C9A25B]/30 text-[#E4C88E] [.light_&]:text-[#8A6522] border border-[#C9A25B]/40 transition-colors cursor-pointer"
                            title="点击启动步骤倒计时提醒"
                          >
                            <Timer className="w-3.5 h-3.5" />
                            <span>计时 {step.durationMinutes} 分钟</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-primary/90 leading-relaxed pl-0 sm:pl-11">
                      {step.instruction}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 pl-0 sm:pl-11 pt-1">
                      <div className="rounded-xl p-3 bg-[#C9A25B]/8 border border-[#C9A25B]/20 text-xs space-y-1">
                        <div className="font-semibold text-[#E4C88E] [.light_&]:text-[#8A6522] flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5" />
                          火候与感官判据
                        </div>
                        <p className="text-secondary leading-relaxed">{step.visualCue}</p>
                      </div>
                      <div className="rounded-xl p-3 bg-[#B8332A]/8 border border-[#B8332A]/22 text-xs space-y-1">
                        <div className="font-semibold text-[#F29C95] [.light_&]:text-[#A62820] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          主厨防翻车贴士
                        </div>
                        <p className="text-secondary leading-relaxed">{step.chefTip}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>

            {/* Home Kitchen Adaptation & Plating Guide */}
            <div className="surface-card rounded-2xl p-5 sm:p-6 border border-[#C9A25B]/30 bg-gradient-to-br from-[#C9A25B]/8 to-transparent space-y-4">
              <h3 className="font-display text-lg font-bold text-[#E4C88E] [.light_&]:text-[#8A6522] flex items-center gap-2">
                <ChefHat className="w-5 h-5" />
                家用厨房平替与米其林摆盘指南
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <div className="font-semibold text-primary">锅具与设备建议</div>
                  <p className="text-secondary leading-relaxed">{dish.homeAdaptation.equipment}</p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-semibold text-primary">稀缺食材平替方案</div>
                  <ul className="space-y-1.5 text-secondary leading-relaxed list-disc pl-4">
                    {dish.homeAdaptation.substitutions.map((sub, i) => (
                      <li key={i}>{sub}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <div className="font-semibold text-primary">器皿与摆盘美学</div>
                  <p className="text-secondary leading-relaxed">
                    {dish.homeAdaptation.platingGuide}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Mobile Action Bar (<680px portrait phones for effortless thumb reach) */}
        <div className="min-[680px]:hidden shrink-0 px-4 pt-2.5 pb-safe border-t border-[#C9A25B]/20 bg-[#171411]/96 [.light_&]:bg-[#FFFDF9]/96 backdrop-blur-xl flex items-center gap-2.5">
          <button
            onClick={handleAddShopping}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-medium border border-[#C9A25B]/45 bg-[#C9A25B]/10 text-[#E4C88E] [.light_&]:text-[#8A6522] cursor-pointer"
          >
            {addedToast ? <Check className="w-4 h-4 text-emerald-400" /> : <ShoppingBasket className="w-4 h-4" />}
            <span>{addedToast ? '已加入清单' : `加清单 (${servings}人)`}</span>
          </button>
          <button
            onClick={() => onStartCookMode(dish, servings)}
            className="flex-[1.35] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#C9A25B] to-[#A67E36] text-[#0C0B0A] shadow-lg shadow-[#C9A25B]/25 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>进入掌勺模式</span>
          </button>
        </div>
      </div>
    </div>
  )
}
