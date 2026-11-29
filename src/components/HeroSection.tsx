import React from 'react'
import { Flame, Sparkles, Award, ChefHat, ArrowDownRight } from 'lucide-react'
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
    <section className="relative overflow-hidden border-b border-[#C9A25B]/15">
      {/* Full-bleed atmospheric background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src={assetUrl('/images/hero-banner.jpg')}
          alt="一饭封神 黑金美食主视觉"
          className="w-full h-full object-cover object-center opacity-45 [.light_&]:opacity-25"
          onError={(e) => {
            ;(e.currentTarget as HTMLImageElement).style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0B0A]/75 via-[#0C0B0A]/65 to-[#0C0B0A] [.light_&]:from-[#F6F1E7]/75 [.light_&]:via-[#F6F1E7]/80 [.light_&]:to-[#F6F1E7]" />
        <div className="absolute inset-0 xiangqi-bg opacity-65" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 pt-6 pb-6 min-[680px]:pt-9 min-[680px]:pb-10 lg:pt-14 lg:pb-14">
        {/* Foldable inner screen (>=680px) uses a balanced 2-half grid with crease-safe gap */}
        <div className="grid min-[680px]:grid-cols-12 gap-5 min-[680px]:gap-7 lg:gap-8 items-center lg:items-end">
          {/* Left Editorial Masthead */}
          <div className="min-[680px]:col-span-6 lg:col-span-7 space-y-3.5 min-[680px]:space-y-4 lg:space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium seal-stamp">
                <Flame className="w-3.5 h-3.5" />
                一饭封神 · 一二季典藏全书
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs gold-stamp">
                <Sparkles className="w-3.5 h-3.5" />
                节目正片实拍原图 × 即梦AI 复刻大片
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.4rem] font-bold leading-[1.15] tracking-wide text-primary">
              百厨对弈，
              <span className="bg-gradient-to-r from-[#E4C88E] via-[#C9A25B] to-[#D6453A] bg-clip-text text-transparent">
                一饭封神
              </span>
              <span className="block text-base sm:text-lg lg:text-2xl font-normal text-secondary mt-1.5 tracking-wider">
                一期入局 · 二期对决 · 巅峰总决赛 精细复刻食谱典藏馆
              </span>
            </h1>

            <p className="text-xs sm:text-sm lg:text-base text-secondary max-w-2xl leading-relaxed line-clamp-3 min-[680px]:line-clamp-none">
              完整收录《一饭封神》第一季（2025）与第二季（2026）中从
              <strong className="text-primary font-medium"> 第1期入局战</strong>、
              <strong className="text-primary font-medium">第2期巅峰对决</strong>到
              <strong className="text-primary font-medium">总决赛封神夜</strong>的{' '}
              <span className="font-num text-[#E4C88E] [.light_&]:text-[#8A6522] font-semibold">
                {totalDishes}
              </span>{' '}
              道高光料理与{' '}
              <span className="font-num text-[#E4C88E] [.light_&]:text-[#8A6522] font-semibold">
                {totalChefs}
              </span>{' '}
              位大小厨师档案。每道菜均配备精准克重换算、火候控温判据、评审原声点评、家用厨房平替方案与沉浸式掌勺计时器。
            </p>

            {/* Quick Stage Launch Pills (horizontal rail on narrow mobile, wrapped on foldable/desktop) */}
            <div className="flex min-[680px]:flex-wrap gap-2 pt-0.5 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
              <button
                onClick={() => onQuickFilter({ season: 1, episode: '第1期 · 入局战' })}
                className="shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#C9A25B] text-[#0C0B0A] hover:bg-[#E4C88E] transition-all shadow-lg shadow-[#C9A25B]/20 cursor-pointer flex items-center gap-1"
              >
                <span>第一季 · 入局战</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onQuickFilter({ season: 1, episode: '第2期 · 对决战' })}
                className="shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border border-[#C9A25B]/40 text-primary hover:bg-[#C9A25B]/15 transition-all cursor-pointer"
              >
                第一季 · 1V1对决
              </button>
              <button
                onClick={() => onQuickFilter({ season: 2, episode: 'all' })}
                className="shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border border-[#B8332A]/50 bg-[#B8332A]/12 text-[#F29C95] [.light_&]:text-[#A62820] hover:bg-[#B8332A]/25 transition-all cursor-pointer"
              >
                第二季全收录
              </button>
              <button
                onClick={() => onQuickFilter({ season: 'all', episode: '总决赛 · 封神之夜' })}
                className="shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border border-[#C9A25B]/25 text-secondary hover:text-primary hover:border-[#C9A25B]/50 transition-all cursor-pointer"
              >
                总决赛封神作
              </button>
            </div>
          </div>

          {/* Right: Dual Season Champion Spotlight Cards */}
          <div className="min-[680px]:col-span-6 lg:col-span-5 grid grid-cols-1 gap-3">
            {/* S1 Champion Card */}
            <button
              onClick={() => onOpenDish('s1-17')}
              className="group surface-card rounded-2xl p-4 text-left hover:border-[#C9A25B]/55 transition-all flex items-center gap-4 cursor-pointer"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#C9A25B]/30">
                <img
                  src={assetUrl('/images/original/s1-17.jpg')}
                  alt="姜汁冰淇淋配热炖蛋"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-1 left-1 text-[9px] px-1.5 py-0.5 rounded bg-[#0C0B0A]/80 text-[#E4C88E] font-medium">
                  S1冠军
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#C9A25B] font-medium">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>第一季总冠军 · 屈雨瑜（宴究生）</span>
                </div>
                <h3 className="font-display text-base font-bold text-primary truncate mt-0.5 group-hover:text-[#E4C88E] [.light_&]:group-hover:text-[#8A6522] transition-colors">
                  姜汁冰淇淋配热炖蛋
                </h3>
                <p className="text-xs text-muted line-clamp-2 mt-1">
                  30分钟鸡蛋终局车轮战冰火破局，一举击败大厨夺冠 →
                </p>
              </div>
            </button>

            {/* S2 Champion Card */}
            <button
              onClick={() => onOpenDish('s2-18')}
              className="group surface-card rounded-2xl p-4 text-left hover:border-[#B8332A]/60 transition-all flex items-center gap-4 cursor-pointer"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#B8332A]/40">
                <img
                  src={assetUrl('/images/original/s2-18.jpg')}
                  alt="封神四次勾芡麻婆豆腐"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-1 left-1 text-[9px] px-1.5 py-0.5 rounded bg-[#B8332A] text-white font-medium">
                  S2冠军
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#E35D52] [.light_&]:text-[#A62820] font-medium">
                  <ChefHat className="w-3.5 h-3.5 shrink-0" />
                  <span>第二季总冠军 · 邓华东（荣派泰斗）</span>
                </div>
                <h3 className="font-display text-base font-bold text-primary truncate mt-0.5 group-hover:text-[#E4C88E] [.light_&]:group-hover:text-[#8A6522] transition-colors">
                  四次勾芡 · 拌饭版麻婆豆腐
                </h3>
                <p className="text-xs text-muted line-clamp-2 mt-1">
                  七旬大师缺料临场应变，麻、辣、烫、鲜、酥、捆、嫩令谢霆锋光盘 →
                </p>
              </div>
            </button>

            {/* Judges Row */}
            <div className="sm:col-span-2 lg:col-span-1 surface-card rounded-xl px-4 py-3 space-y-2">
              <div className="text-[11px] text-muted tracking-wider">三大核心评审维度</div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-secondary">
                <span className="whitespace-nowrap">
                  <strong className="text-primary">谢霆锋</strong> · 创意世界观
                </span>
                <span className="hidden sm:inline opacity-30">|</span>
                <span className="whitespace-nowrap">
                  <strong className="text-primary">张勇</strong> · 食材本味
                </span>
                <span className="hidden sm:inline opacity-30">|</span>
                <span className="whitespace-nowrap">
                  <strong className="text-primary">郑永麒</strong> · Balance
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
