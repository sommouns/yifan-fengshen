import React, { useState, useMemo } from 'react'
import { MapPin, Award, UtensilsCrossed, Quote, X, Camera } from 'lucide-react'
import { Chef, Faction, SeasonId } from '../types/culinary'
import { getDishesByChef } from '../data'

interface ChefArchiveProps {
  chefs: Chef[]
  selectedChefId: string | null
  onSelectChef: (chefId: string | null) => void
  onOpenDish: (dishId: string) => void
}

export const ChefArchive: React.FC<ChefArchiveProps> = ({
  chefs,
  selectedChefId,
  onSelectChef,
  onOpenDish,
}) => {
  const [seasonFilter, setSeasonFilter] = useState<SeasonId | 'all'>('all')
  const [factionFilter, setFactionFilter] = useState<Faction | 'all'>('all')

  const filteredChefs = useMemo(() => {
    return chefs.filter((c) => {
      if (seasonFilter !== 'all' && c.season !== seasonFilter) return false
      if (factionFilter !== 'all' && c.faction !== factionFilter) return false
      return true
    })
  }, [chefs, seasonFilter, factionFilter])

  const activeChef = selectedChefId ? chefs.find((c) => c.id === selectedChefId) ?? null : null
  const activeChefDishes = activeChef ? getDishesByChef(activeChef.id) : []

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs seal-stamp px-3 py-1 rounded-full">
            楚河汉界 · 象棋阵营图鉴
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary">
            百厨棋局 · 红帅大厨 × 黑卒小厨
          </h2>
          <p className="text-sm text-secondary max-w-2xl">
            灵感源自《一饭封神》中国象棋赛制：红方为米其林/黑珍珠殿堂名厨（大厨），黑方为卧虎藏龙的新锐与民间高手（小厨）。点击任意厨师查阅其代表作与完整复刻菜谱。
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex p-1 rounded-xl bg-[#161310] [.light_&]:bg-[#EAE2D3] border border-[#C9A25B]/20">
            {(['all', 1, 2] as const).map((s) => (
              <button
                key={String(s)}
                onClick={() => setSeasonFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  seasonFilter === s ? 'bg-[#C9A25B] text-[#0C0B0A]' : 'text-secondary hover:text-primary'
                }`}
              >
                {s === 'all' ? '全两季' : s === 1 ? '第一季' : '第二季'}
              </button>
            ))}
          </div>

          <div className="flex p-1 rounded-xl bg-[#161310] [.light_&]:bg-[#EAE2D3] border border-[#C9A25B]/20">
            {(['all', '大厨', '小厨'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFactionFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                  factionFilter === f
                    ? f === '大厨'
                      ? 'bg-[#B8332A] text-white'
                      : 'bg-[#C9A25B] text-[#0C0B0A]'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {f === 'all' ? '全部阵营' : f === '大厨' ? '红方·大厨' : '黑方·小厨'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chef Cards Grid (2 crease-safe columns on Foldable >=680px, 3 on Desktop) */}
      <div className="grid grid-cols-1 min-[680px]:grid-cols-2 lg:grid-cols-3 gap-5 min-[680px]:gap-7 lg:gap-5">
        {filteredChefs.map((chef) => {
          const dishes = getDishesByChef(chef.id)
          const isMaster = chef.faction === '大厨'

          return (
            <div
              key={chef.id}
              onClick={() => onSelectChef(chef.id)}
              className="group surface-card rounded-2xl p-5 hover:border-[#C9A25B]/55 transition-all flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {chef.avatar ? (
                      <div className="relative w-16 h-16 shrink-0">
                        <img
                          src={chef.avatar}
                          alt={chef.name}
                          loading="lazy"
                          className={`w-16 h-16 rounded-2xl object-cover ring-1 group-hover:scale-105 transition-transform duration-500 ${
                            chef.avatarPosition === 'top' ? 'object-top' : 'object-center'
                          } ${
                            isMaster ? 'ring-[#B8332A]/65' : 'ring-[#C9A25B]/55'
                          }`}
                        />
                        <span
                          className={`absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center font-display text-xs font-bold shadow ${
                            isMaster ? 'chess-piece-red' : 'chess-piece-black'
                          }`}
                        >
                          {chef.chessPiece}
                        </span>
                      </div>
                    ) : (
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center font-display text-2xl font-bold shrink-0 group-hover:scale-105 transition-transform ${
                          isMaster ? 'chess-piece-red' : 'chess-piece-black'
                        }`}
                      >
                        {chef.chessPiece}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-xl font-bold text-primary group-hover:text-[#E4C88E] [.light_&]:group-hover:text-[#8A6522] transition-colors">
                          {chef.name}
                        </h3>
                        {chef.nickname && (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#C9A25B]/12 text-[#C9A25B] [.light_&]:text-[#8A6522]">
                            {chef.nickname}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-[#C9A25B]" />
                        <span>
                          {chef.city} · {chef.restaurant}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded font-medium ${
                      isMaster ? 'seal-stamp' : 'gold-stamp'
                    }`}
                  >
                    {chef.season === 1 ? '第一季' : '第二季'} · {chef.faction}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#C9A25B]/15 text-[#E4C88E] [.light_&]:text-[#8A6522] font-medium">
                    {chef.rankBadge}
                  </span>
                </div>

                <p className="text-xs text-secondary leading-relaxed line-clamp-3">{chef.bio}</p>

                <blockquote className="text-xs italic text-muted border-l-2 border-[#C9A25B]/40 pl-3 py-0.5 line-clamp-2">
                  “{chef.philosophy}”
                </blockquote>
              </div>

              {/* Linked Dishes */}
              <div className="pt-3 border-t border-[#C9A25B]/12 space-y-2">
                <div className="text-[11px] text-muted flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <UtensilsCrossed className="w-3 h-3 text-[#C9A25B]" />
                    本馆收录代表作 ({dishes.length})
                  </span>
                  <span className="text-[#C9A25B] group-hover:translate-x-0.5 transition-transform">
                    完整档案 →
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dishes.map((d) => (
                    <button
                      key={d.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        onOpenDish(d.id)
                      }}
                      className="text-xs px-2.5 py-1 rounded-lg bg-[#0E0C0A]/70 [.light_&]:bg-[#EFE7D8] hover:bg-[#C9A25B]/20 border border-[#C9A25B]/20 text-primary transition-colors cursor-pointer truncate max-w-full"
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Chef Detail Modal */}
      {activeChef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => onSelectChef(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto surface-elevated rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {activeChef.avatar ? (
                  <div className="relative w-20 h-20 shrink-0">
                    <img
                      src={activeChef.avatar}
                      alt={activeChef.name}
                      className={`w-20 h-20 rounded-2xl object-cover ring-2 ${
                        activeChef.avatarPosition === 'top' ? 'object-top' : 'object-center'
                      } ${
                        activeChef.faction === '大厨' ? 'ring-[#B8332A]/80' : 'ring-[#C9A25B]/75'
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full flex items-center justify-center font-display text-sm font-bold shadow-md ${
                        activeChef.faction === '大厨' ? 'chess-piece-red' : 'chess-piece-black'
                      }`}
                    >
                      {activeChef.chessPiece}
                    </span>
                  </div>
                ) : (
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center font-display text-3xl font-bold shrink-0 ${
                      activeChef.faction === '大厨' ? 'chess-piece-red' : 'chess-piece-black'
                    }`}
                  >
                    {activeChef.chessPiece}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary">
                      {activeChef.name}
                    </h3>
                    {activeChef.nickname && (
                      <span className="px-2.5 py-0.5 rounded-full text-xs gold-stamp">
                        {activeChef.nickname}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-secondary mt-1">
                    {activeChef.restaurant} · {activeChef.city}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectChef(null)}
                className="p-2 rounded-full border border-[#C9A25B]/25 text-secondary hover:text-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs seal-stamp font-medium">
                {activeChef.rankBadge}
              </span>
              {activeChef.honors.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-[#C9A25B]/12 text-[#E4C88E] [.light_&]:text-[#8A6522]"
                >
                  <Award className="w-3 h-3" />
                  {h}
                </span>
              ))}
            </div>

            <div className="surface-card rounded-2xl p-4 space-y-2">
              <div className="text-xs font-semibold text-[#C9A25B] flex items-center gap-1.5">
                <Quote className="w-3.5 h-3.5" /> 料理世界观
              </div>
              <p className="font-display text-base italic text-primary leading-relaxed">
                “{activeChef.philosophy}”
              </p>
            </div>

            <p className="text-sm text-secondary leading-relaxed">{activeChef.bio}</p>

            {/* Chef's Dishes */}
            <div className="space-y-3 pt-2 border-t border-[#C9A25B]/15">
              <h4 className="font-display text-lg font-bold text-primary">
                封神代表作详录 ({activeChefDishes.length}道)
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {activeChefDishes.map((dish) => (
                  <button
                    key={dish.id}
                    onClick={() => {
                      onSelectChef(null)
                      onOpenDish(dish.id)
                    }}
                    className="group surface-card rounded-2xl overflow-hidden text-left hover:border-[#C9A25B]/60 transition-all cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#14110E] relative">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded bg-[#0C0B0A]/80 text-[#E4C88E]">
                        {dish.episode}
                      </span>
                      {dish.originalImage && (
                        <span className="absolute top-2 right-2 inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/85 text-emerald-200 border border-emerald-400/40">
                          <Camera className="w-2.5 h-2.5" />
                          原图
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 space-y-1">
                      <h5 className="font-display font-bold text-primary group-hover:text-[#C9A25B] transition-colors">
                        {dish.name}
                      </h5>
                      <p className="text-xs text-muted line-clamp-2">{dish.tagline}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
