import React, { useState, useMemo } from 'react'
import { X, ShoppingBasket, Trash2, CheckCircle2, Circle, Copy, Check } from 'lucide-react'
import { ShoppingItem } from '../types/culinary'

interface ShoppingListDrawerProps {
  open: boolean
  items: ShoppingItem[]
  onClose: () => void
  onToggleItem: (id: string) => void
  onRemoveItem: (id: string) => void
  onClearChecked: () => void
  onClearAll: () => void
}

export const ShoppingListDrawer: React.FC<ShoppingListDrawerProps> = ({
  open,
  items,
  onClose,
  onToggleItem,
  onRemoveItem,
  onClearChecked,
  onClearAll,
}) => {
  const [copied, setCopied] = useState(false)

  const groupedByDish = useMemo(() => {
    const map = new Map<string, ShoppingItem[]>()
    for (const item of items) {
      const list = map.get(item.dishName) ?? []
      list.push(item)
      map.set(item.dishName, list)
    }
    return Array.from(map.entries())
  }, [items])

  if (!open) return null

  const handleCopy = async () => {
    const lines: string[] = ['【一饭封神 · 买菜备料清单】']
    for (const [dishName, list] of groupedByDish) {
      lines.push(`\n▸ ${dishName}`)
      for (const item of list) {
        lines.push(`  ${item.checked ? '☑' : '☐'} ${item.name} — ${item.amountText}`)
      }
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full surface-elevated border-l border-[#C9A25B]/25 flex flex-col shadow-2xl"
      >
        <div className="p-5 border-b border-[#C9A25B]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBasket className="w-5 h-5 text-[#C9A25B]" />
            <div>
              <h3 className="font-display text-lg font-bold text-primary">买菜备料清单</h3>
              <p className="text-xs text-muted">共 {items.length} 项食材 · 本地自动保存</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-[#C9A25B]/20 text-secondary hover:text-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBasket className="w-12 h-12 text-[#C9A25B]/35 mx-auto" />
              <p className="text-sm text-secondary">买菜清单还是空的</p>
              <p className="text-xs text-muted max-w-xs mx-auto">
                打开任意一道封神菜谱，选择人数份量后点击“加入买菜清单”，即可一键整理采购食材！
              </p>
            </div>
          ) : (
            groupedByDish.map(([dishName, dishItems]) => (
              <div key={dishName} className="surface-card rounded-2xl p-4 space-y-2.5">
                <h4 className="font-display text-sm font-bold text-[#E4C88E] [.light_&]:text-[#8A6522] pb-2 border-b border-[#C9A25B]/15">
                  {dishName}
                </h4>
                <ul className="space-y-1.5">
                  {dishItems.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-2 text-xs">
                      <button
                        onClick={() => onToggleItem(item.id)}
                        className="flex items-center gap-2 text-left min-w-0 flex-1 py-1 cursor-pointer"
                      >
                        {item.checked ? (
                          <CheckCircle2 className="w-4 h-4 text-[#C9A25B] shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-muted shrink-0" />
                        )}
                        <span
                          className={`truncate ${
                            item.checked ? 'line-through text-muted' : 'text-primary'
                          }`}
                        >
                          {item.name}
                        </span>
                      </button>
                      <span className="font-num text-[#C9A25B] shrink-0">{item.amountText}</span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-muted hover:text-[#E35D52] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-[#C9A25B]/15 space-y-2.5">
            <button
              onClick={handleCopy}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C9A25B] to-[#A67E36] text-[#0C0B0A] text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '已复制文本，可直接粘贴至微信/备忘录' : '一键复制完整买菜清单'}</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onClearChecked}
                className="py-2 rounded-xl border border-[#C9A25B]/25 text-xs text-secondary hover:text-primary cursor-pointer"
              >
                清理已勾选项
              </button>
              <button
                onClick={onClearAll}
                className="py-2 rounded-xl border border-[#B8332A]/35 text-xs text-[#E35D52] hover:bg-[#B8332A]/10 cursor-pointer"
              >
                清空全部清单
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
