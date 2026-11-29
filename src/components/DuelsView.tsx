import React from 'react'
import { Crown, Sparkles, ArrowRight } from 'lucide-react'
import { Duel } from '../types/culinary'
import { getChefById, getDishById } from '../data'

interface DuelsViewProps {
  duels: Duel[]
  onOpenDish: (dishId: string) => void
}

export const DuelsView: React.FC<DuelsViewProps> = ({ duels, onOpenDish }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2.5 pb-6 border-b border-[#D4AF6A]/15">
        <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase text-[#D4AF6A] [.light_&]:text-[#825E1F]">
          <span className="w-6 h-px bg-[#D4AF6A]/60" />
          <span>HEAD-TO-HEAD DUELS · 棋局复盘</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary tracking-wider">
          巅峰对决 · {duels.length} 大封神名局
        </h2>
        <p className="text-xs sm:text-sm text-secondary max-w-xl leading-relaxed">
          点击任意一道对局作品，即可直达精准克重配料表与保姆级复刻工艺详录。
        </p>
      </div>

      <div className="space-y-7">
        {duels.map((duel) => {
          const redDish = getDishById(duel.redDishId)
          const blackDish = getDishById(duel.blackDishId)
          if (!redDish || !blackDish) return null
          const redChef = getChefById(redDish.chefId)
          const blackChef = getChefById(blackDish.chefId)

          return (
            <div
              key={duel.id}
              className="surface-card rounded-3xl p-5 sm:p-7 space-y-5 relative overflow-hidden"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C9A25B]/15">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs px-2.5 py-0.5 rounded-md bg-[#C9A25B]/15 text-[#E4C88E] [.light_&]:text-[#8A6522] font-medium">
                      {duel.stage}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-md seal-stamp font-medium">
                      命题食材：{duel.themeIngredient}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-primary">
                    {duel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary">{duel.subtitle}</p>
                </div>
              </div>

              {/* Side-by-Side VS Cards (Foldable >=680px places Red on left screen half, VS on hinge, Black on right half!) */}
              <div className="grid min-[680px]:grid-cols-11 gap-4 items-stretch">
                {[
                  { dish: redDish, chef: redChef, side: '红方', isRed: true },
                  { dish: blackDish, chef: blackChef, side: '黑方', isRed: false },
                ].map((entry, idx) => {
                  const isWinner = duel.winnerDishId === entry.dish.id
                  return (
                    <React.Fragment key={entry.dish.id}>
                      {idx === 1 && (
                        <div className="min-[680px]:col-span-1 flex items-center justify-center py-2">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#B8332A] to-[#C9A25B] text-white font-display font-bold text-base sm:text-lg flex items-center justify-center shadow-lg">
                            VS
                          </div>
                        </div>
                      )}
                      <button
                        onClick={() => onOpenDish(entry.dish.id)}
                        className={`min-[680px]:col-span-5 group text-left rounded-2xl overflow-hidden border transition-all flex flex-col cursor-pointer ${
                          isWinner
                            ? 'border-[#C9A25B]/70 bg-[#C9A25B]/8 shadow-lg shadow-[#C9A25B]/10'
                            : 'border-[#C9A25B]/20 bg-[#0E0C0A]/40 [.light_&]:bg-[#F5EFE6]/70 hover:border-[#C9A25B]/45'
                        }`}
                      >
                        <div className="relative aspect-[16/9] overflow-hidden bg-[#14110E]">
                          <img
                            src={entry.dish.image}
                            alt={entry.dish.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                            <span
                              className={`text-[11px] px-2 py-0.5 rounded font-medium ${
                                entry.isRed
                                  ? 'bg-[#B8332A] text-white'
                                  : 'bg-[#1D1916] text-[#E4C88E] border border-[#C9A25B]/40'
                              }`}
                            >
                              {entry.side} · {entry.chef?.faction}
                            </span>
                            {isWinner && (
                              <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#C9A25B] text-[#0C0B0A] font-bold">
                                <Crown className="w-3 h-3" /> 胜出封神
                              </span>
                            )}
                          </div>
                          <div className="absolute bottom-2.5 left-3 right-3">
                            <h4 className="font-display text-lg font-bold text-white group-hover:text-[#E4C88E] transition-colors">
                              {entry.dish.name}
                            </h4>
                          </div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-primary">
                              {entry.chef?.name}
                              {entry.chef?.nickname ? `（${entry.chef.nickname}）` : ''}
                            </span>
                            <span className="text-muted">{entry.dish.cuisine}</span>
                          </div>
                          <p className="text-xs text-secondary line-clamp-2">{entry.dish.tagline}</p>
                          <div className="text-xs font-medium text-[#C9A25B] flex items-center gap-1 pt-1">
                            <span>查看完整复刻做法</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </button>
                    </React.Fragment>
                  )
                })}
              </div>

              {/* Analysis & Verdict */}
              <div className="grid md:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl p-4 bg-[#C9A25B]/6 border border-[#C9A25B]/15 space-y-1">
                  <div className="text-xs font-semibold text-[#E4C88E] [.light_&]:text-[#8A6522] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> 棋局复盘
                  </div>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {duel.analysis}
                  </p>
                </div>
                <div className="rounded-xl p-4 bg-[#B8332A]/6 border border-[#B8332A]/20 space-y-1">
                  <div className="text-xs font-semibold text-[#F29C95] [.light_&]:text-[#A62820] flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5" /> 评审裁决
                  </div>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {duel.judgeVerdict}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
