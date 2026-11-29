import React, { useState, useEffect } from 'react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Flame,
  Timer,
  Eye,
  AlertCircle,
  ListChecks,
  CheckCircle2,
} from 'lucide-react'
import { Dish } from '../types/culinary'

interface CookModeOverlayProps {
  dish: Dish
  servings: number
  onClose: () => void
  onStartTimer: (id: string, label: string, minutes: number) => void
}

function scale(amount: number | null, ratio: number): string {
  if (amount === null) return '适量'
  const v = amount * ratio
  return Number.isInteger(v) ? String(v) : v < 10 ? v.toFixed(1).replace(/\.0$/, '') : String(Math.round(v))
}

export const CookModeOverlay: React.FC<CookModeOverlayProps> = ({
  dish,
  servings,
  onClose,
  onStartTimer,
}) => {
  const [stepIdx, setStepIdx] = useState(0)
  const [showIngredients, setShowIngredients] = useState(false)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const currentStep = dish.steps[stepIdx]
  const total = dish.steps.length
  const ratio = servings / dish.baseServings

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX
    const dx = endX - touchStartX
    setTouchStartX(null)
    if (Math.abs(dx) < 55) return
    if (dx < 0 && stepIdx < total - 1) setStepIdx((i) => i + 1)
    if (dx > 0 && stepIdx > 0) setStepIdx((i) => i - 1)
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && stepIdx < total - 1) setStepIdx((i) => i + 1)
      if (e.key === 'ArrowLeft' && stepIdx > 0) setStepIdx((i) => i - 1)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [stepIdx, total, onClose])

  return (
    <div className="fixed inset-0 z-[60] bg-[#0B0A09] text-[#F5EFE6] flex flex-col">
      {/* Top Bar */}
      <div className="px-4 sm:px-8 h-16 border-b border-[#C9A25B]/20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#C9A25B] text-[#0C0B0A] shrink-0">
            掌勺模式
          </span>
          <h2 className="font-display text-base sm:text-xl font-bold truncate">{dish.name}</h2>
          <span className="hidden sm:inline text-xs text-[#A69C8E] font-num">({servings}人份)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowIngredients((s) => !s)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              showIngredients
                ? 'bg-[#C9A25B] text-[#0C0B0A] border-[#C9A25B]'
                : 'border-[#C9A25B]/35 text-[#E4C88E] hover:bg-[#C9A25B]/15'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            <span>速查配料表</span>
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-[#1D1915]">
        <div
          className="h-full bg-gradient-to-r from-[#C9A25B] to-[#D6453A] transition-all duration-300"
          style={{ width: `${((stepIdx + 1) / total) * 100}%` }}
        />
      </div>

      {/* Body (Swipe left/right on mobile + Foldable Inner-Screen Stand Split >=680px) */}
      <div
        className="flex-1 flex overflow-hidden relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 min-[680px]:p-8 lg:p-12 flex items-start min-[680px]:items-center justify-center">
          <div className="max-w-5xl w-full grid grid-cols-1 min-[680px]:grid-cols-12 gap-5 min-[680px]:gap-8 items-start">
            {/* Left Foldable Half: Visual Reference + Step Counter + Heat + Timer */}
            <div className="min-[680px]:col-span-5 space-y-4">
              <div className="hidden min-[680px]:block relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#C9A25B]/25 bg-[#161310]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-[#0C0B0A]/80 border border-[#C9A25B]/40 text-[#E4C88E]">
                    {currentStep.phase}
                  </span>
                  <span className="font-num text-sm font-bold text-[#E4C88E]">
                    步骤 {currentStep.stepNumber}/{total}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-num text-3xl sm:text-4xl font-bold text-[#C9A25B]">
                    {String(currentStep.stepNumber).padStart(2, '0')}
                    <span className="text-lg text-[#7D7366]">/{String(total).padStart(2, '0')}</span>
                  </span>
                  <span className="min-[680px]:hidden px-3 py-1 rounded-full text-xs border border-[#C9A25B]/40 text-[#E4C88E]">
                    {currentStep.phase}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm bg-[#B8332A]/20 text-[#F29C95] border border-[#B8332A]/40">
                  <Flame className="w-4 h-4 shrink-0" />
                  {currentStep.heatLevel}
                </span>
              </div>

              {currentStep.durationMinutes && (
                <button
                  onClick={() =>
                    onStartTimer(
                      `${dish.id}-cook-${currentStep.stepNumber}`,
                      `${dish.name} · 步骤${currentStep.stepNumber}`,
                      currentStep.durationMinutes!
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-num font-semibold bg-[#C9A25B] text-[#0C0B0A] hover:bg-[#E4C88E] transition-colors cursor-pointer shadow-lg shadow-[#C9A25B]/20"
                >
                  <Timer className="w-4 h-4" />
                  启动 {currentStep.durationMinutes} 分钟步骤倒计时
                </button>
              )}

              <div className="rounded-2xl p-4 bg-[#191612] border border-[#C9A25B]/25 space-y-1.5">
                <div className="text-xs font-semibold text-[#E4C88E] flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> 火候感官判据
                </div>
                <p className="text-sm text-[#BFB5A7] leading-relaxed">{currentStep.visualCue}</p>
              </div>
            </div>

            {/* Right Foldable Half: Large Step Instruction + Chef Tip */}
            <div className="min-[680px]:col-span-7 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[#F5EFE6]">
                {currentStep.title}
              </h3>

              <p className="text-base sm:text-lg lg:text-xl text-[#E5DDD1] leading-relaxed lg:leading-[1.9]">
                {currentStep.instruction}
              </p>

              <div className="rounded-2xl p-4 sm:p-5 bg-[#1C1211] border border-[#B8332A]/35 space-y-1.5">
                <div className="text-xs font-semibold text-[#F29C95] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> 主厨关键避坑贴士
                </div>
                <p className="text-sm sm:text-base text-[#D3C7B8] leading-relaxed">
                  {currentStep.chefTip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients Quick Peek Drawer */}
        {showIngredients && (
          <aside className="w-80 sm:w-96 border-l border-[#C9A25B]/20 bg-[#13110E] overflow-y-auto p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#C9A25B]/15">
              <h4 className="font-display font-bold text-[#E4C88E]">配料克重速查 ({servings}人份)</h4>
              <button onClick={() => setShowIngredients(false)} className="text-[#7D7366] hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {dish.ingredients.map((grp, idx) => (
              <div key={idx} className="space-y-2">
                <div className="text-[11px] font-semibold text-[#C9A25B] uppercase">{grp.category}</div>
                <ul className="space-y-1.5 text-xs">
                  {grp.items.map((item, i) => (
                    <li key={i} className="flex justify-between gap-2 text-[#D5CBC0]">
                      <span>{item.name}</span>
                      <span className="font-num text-[#E4C88E] shrink-0">
                        {scale(item.amount, ratio)}
                        {item.amount !== null ? ` ${item.unit}` : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <div className="px-4 sm:px-8 pt-3.5 pb-safe border-t border-[#C9A25B]/20 bg-[#12100E] flex items-center justify-between gap-4">
        <button
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#C9A25B]/30 text-sm font-medium disabled:opacity-30 hover:bg-[#C9A25B]/10 transition-all cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>上一步</span>
        </button>

        {/* Step Dots */}
        <div className="hidden sm:flex items-center gap-2">
          {dish.steps.map((s, idx) => (
            <button
              key={s.stepNumber}
              onClick={() => setStepIdx(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === stepIdx
                  ? 'w-8 bg-[#C9A25B]'
                  : idx < stepIdx
                    ? 'w-2.5 bg-[#C9A25B]/50'
                    : 'w-2.5 bg-white/15 hover:bg-white/30'
              }`}
              title={`步骤 ${idx + 1}: ${s.title}`}
            />
          ))}
        </div>

        {stepIdx < total - 1 ? (
          <button
            onClick={() => setStepIdx((i) => Math.min(total - 1, i + 1))}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#C9A25B] to-[#A67E36] text-[#0C0B0A] text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
          >
            <span>下一步</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B8332A] text-white text-sm font-semibold hover:bg-[#D6453A] transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>大功告成 · 退出掌勺</span>
          </button>
        )}
      </div>
    </div>
  )
}
