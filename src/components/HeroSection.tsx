import React from 'react'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { EpisodeStage, SeasonId } from '../types/culinary'
import { assetUrl } from '../data'

interface HeroSectionProps {
  totalDishes: number
  totalChefs: number
  onQuickFilter: (opts: { season?: SeasonId | 'all'; episode?: EpisodeStage | 'all' }) => void
  onOpenDish: (dishId: string) => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalDishes,
  totalChefs,
  onQuickFilter,
  onOpenDish,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#D4AF6A]/15">
      {/* Full-bleed atmospheric fine-dining photograph */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={assetUrl('/images/hero-banner.jpg')}
          alt="一饭封神 黑金高级餐饮主视觉"
          className="w-full h-full object-cover object-center opacity-50 [.light_&]:opacity-22 scale-[1.02]"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070605]/94 via-[#070605]/72 to-[#070605]/45 [.light_&]:from-[#F6F1E8]/95 [.light_&]:via-[#F6F1E8]/80 [.light_&]:to-[#F6F1E8]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070605] via-transparent to-[#070605]/45 [.light_&]:from-[#F6F1E8] [.light_&]:to-[#F6F1E8]/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-7 min-[680px]:py-14 lg:py-20">
        <div className="grid min-[680px]:grid-cols-12 gap-6 min-[680px]:gap-8 lg:gap-12 items-end">
          {/* Left: Restrained Michelin Editorial Masthead */}
          <div className="min-[680px]:col-span-6 lg:col-span-7 space-y-4 min-[680px]:space-y-6">
            <div className="flex items-center gap-3 text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#D4AF6A] [.light_&]:text-[#825E1F]">
              <span className="w-6 sm:w-7 h-px bg-[#D4AF6A]/60" />
              <span>CHEF OF CHINA · FINE DINING ARCHIVE</span>
            </div>

            <div className="space-y-2 min-[680px]:space-y-3">
              <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[4rem] font-bold leading-[1.08] tracking-[0.06em] text-primary">
                一饭
                <span className="bg-gradient-to-r from-[#F0DAB0] via-[#D4AF6A] to-[#B68B42] bg-clip-text text-transparent">
                  封神
                </span>
              </h1>
              <p className="font-display text-sm sm:text-lg lg:text-xl text-secondary tracking-[0.1em]">
                第一季 · 第二季典藏食谱与名厨风味全录
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 text-xs text-muted tracking-wider pt-0.5">
              <span>
                <strong className="font-num text-sm text-[#EBD2A0] [.light_&]:text-[#825E1F] mr-1">
                  {totalDishes}
                </strong>
                道菜谱
              </span>
              <span className="w-px h-3 bg-[#D4AF6A]/25" />
              <span>
                <strong className="font-num text-sm text-[#EBD2A0] [.light_&]:text-[#825E1F] mr-1">
                  {totalChefs}
                </strong>
                位名厨
              </span>
              <span className="w-px h-3 bg-[#D4AF6A]/25" />
              <span>家用克重 · 控温复刻</span>
            </div>

            {/* Minimal Dual CTAs (44px+ mobile touch height) */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <button
                onClick={() => onQuickFilter({ season: 'all', episode: 'all' })}
                className="min-h-[42px] px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wider bg-gradient-to-r from-[#DEC084] to-[#B89048] text-[#080706] hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-[#D4AF6A]/20 cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>品鉴全两季菜谱</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onQuickFilter({ season: 'all', episode: '总决赛 · 封神之夜' })}
                className="min-h-[42px] px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm tracking-wider border border-[#D4AF6A]/35 text-[#EBD2A0] [.light_&]:text-[#825E1F] hover:bg-[#D4AF6A]/10 hover:border-[#D4AF6A]/65 active:scale-[0.98] transition-all cursor-pointer"
              >
                总决赛封神作
              </button>
            </div>
          </div>

          {/* Right: Mobile Horizontal Snap Carousel (<680px) -> Foldable/Desktop Vertical Stack (>=680px) */}
          <div className="min-[680px]:col-span-6 lg:col-span-5 flex min-[680px]:flex-col gap-3 min-w-0 overflow-x-auto min-[680px]:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 min-[680px]:mx-0 min-[680px]:px-0 pb-1 min-[680px]:pb-0">
            <button
              onClick={() => onOpenDish('s1-17')}
              className="group w-[82vw] max-w-[320px] min-[680px]:w-full min-[680px]:max-w-none shrink-0 snap-center surface-card rounded-2xl p-3.5 sm:p-4 text-left hover:border-[#D4AF6A]/50 active:scale-[0.985] transition-all flex items-center gap-3.5 sm:gap-4 cursor-pointer backdrop-blur-md"
            >
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-[#D4AF6A]/25 bg-[#0D0B09]">
                <img
                  src={assetUrl('/images/dishes/s1-17-ginger-custard.jpg')}
                  alt="姜汁冰淇淋配热炖蛋"
                  className="w-full h-full object-cover michelin-photo group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-[10px] tracking-[0.16em] uppercase text-[#D4AF6A] [.light_&]:text-[#825E1F]">
                  SEASON I CHAMPION · 屈雨瑜
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-primary truncate group-hover:text-[#EBD2A0] [.light_&]:group-hover:text-[#825E1F] transition-colors">
                  姜汁冰淇淋配热炖蛋
                </h3>
                <div className="text-xs text-muted flex items-center justify-between gap-2">
                  <span className="truncate">冰火二重奏 · 鸡蛋终局夺冠</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </button>

            <button
              onClick={() => onOpenDish('s2-18')}
              className="group w-[82vw] max-w-[320px] min-[680px]:w-full min-[680px]:max-w-none shrink-0 snap-center surface-card rounded-2xl p-3.5 sm:p-4 text-left hover:border-[#D4AF6A]/50 active:scale-[0.985] transition-all flex items-center gap-3.5 sm:gap-4 cursor-pointer backdrop-blur-md"
            >
              <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-[#D4AF6A]/25 bg-[#0D0B09]">
                <img
                  src={assetUrl('/images/dishes/s2-18-mapo-tofu.jpg')}
                  alt="封神四次勾芡麻婆豆腐"
                  className="w-full h-full object-cover michelin-photo group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-[10px] tracking-[0.16em] uppercase text-[#D4AF6A] [.light_&]:text-[#825E1F]">
                  SEASON II CHAMPION · 邓华东
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-primary truncate group-hover:text-[#EBD2A0] [.light_&]:group-hover:text-[#825E1F] transition-colors">
                  四次勾芡 · 拌饭版麻婆豆腐
                </h3>
                <div className="text-xs text-muted flex items-center justify-between gap-2">
                  <span className="truncate">荣派泰斗七字要义 · 巅峰封神</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
