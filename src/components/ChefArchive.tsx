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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#D4AF6A]/15">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase text-[#D4AF6A] [.light_&]:text-[#825E1F]">
            <span className="w-6 h-px bg-[#D4AF6A]/60" />
            <span>CHEF ARCHIVE · 红帅大厨 × 黑卒小厨</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary tracking-wider">
            百厨棋局
          </h2>
          <p className="text-xs sm:text-sm text-secondary max-w-xl leading-relaxed">
            红方殿堂名厨与黑方民间新锐，点击任意主厨卡片查阅完整档案与代表作复刻食谱。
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

      {/* Spacious Michelin Chef Cards Grid */}
      <div className="grid grid-cols-1 min-[680px]:grid-cols-2 lg:grid-cols-3 gap-6 min-[680px]:gap-7">
        {filteredChefs.map((chef) => {
          const dishes = getDishesByChef(chef.id)
          const isMaster = chef.faction === '大厨'

          return (
            <div
              key={chef.id}
              onClick={() => onSelectChef(chef.id)}
              className="group surface-card rounded-2xl p-6 hover:border-[#D4AF6A]/48 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-5 cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  {chef.avatar ? (
                    <div className="relative w-16 h-16 shrink-0">
                      <img
                        src={chef.avatar}
                        alt={chef.name}
                        loading="lazy"
                        className={`w-16 h-16 rounded-2xl object-cover ring-1 group-hover:scale-105 transition-transform duration-500 ${
                          chef.avatarPosition === 'top' ? 'object-top' : 'object-center'
                        } ${
                          isMaster ? 'ring-[#C84038]/55' : 'ring-[#D4AF6A]/45'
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
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display text-2xl font-bold shrink-0 group-hover:scale-105 transition-transform ${
                        isMaster ? 'chess-piece-red' : 'chess-piece-black'
                      }`}
                    >
                      {chef.chessPiece}
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-[10px] tracking-[0.14em] uppercase text-[#D4AF6A] [.light_&]:text-[#825E1F]">
                      {chef.season === 1 ? 'S1' : 'S2'} · {chef.rankBadge}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-primary group-hover:text-[#EBD2A0] [.light_&]:group-hover:text-[#825E1F] transition-colors truncate">
                      {chef.name}
                      {chef.nickname && (
                        <span className="ml-1.5 text-xs font-sans font-normal text-muted">
                          {chef.nickname}
                        </span>
                      )}
                    </h3>
                    <div className="text-xs text-muted flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#D4AF6A]/70 shrink-0" />
                      <span className="truncate">
                        {chef.city} · {chef.restaurant}
                      </span>
                    </div>
                  </div>
                </div>

                <blockquote className="text-xs italic text-secondary border-l border-[#D4AF6A]/35 pl-3.5 py-0.5 line-clamp-2 leading-relaxed">
                  “{chef.philosophy}”
                </blockquote>
              </div>

              {/* Clean Footer: Dish Count + Direct Links */}
              <div className="pt-4 border-t border-[#D4AF6A]/10 flex items-center justify-between gap-2 text-xs">
                <span className="text-muted flex items-center gap-1.5 truncate">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#D4AF6A]/80 shrink-0" />
                  <span className="truncate">
                    {dishes[0]?.name ?? '代表作'}
                    {dishes.length > 1 ? ` 等 ${dishes.length} 道` : ''}
                  </span>
                </span>
                <span className="shrink-0 text-[#D4AF6A] group-hover:translate-x-0.5 transition-transform">
                  档案 →
                </span>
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
