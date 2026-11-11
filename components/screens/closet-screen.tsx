'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Filter, Search, X } from 'lucide-react'
import { ClosetItemCard } from '@/components/closet-item-card'
import { OutfitVisual } from '@/components/outfit-visual'
import type { ClosetCollection, ClosetTab, ClothingItem, Outfit } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ClosetScreenProps {
  items: ClothingItem[]
  outfits: Outfit[]
}

const tabs: { id: ClosetTab; label: string }[] = [
  { id: 'items', label: 'Items' },
  { id: 'outfits', label: 'Outfits' },
  { id: 'collections', label: 'Collections' }
]

const filters = ['All', 'Owned', 'For Sale', 'Sold']

export function ClosetScreen({ items, outfits }: ClosetScreenProps) {
  const [activeTab, setActiveTab] = useState<ClosetTab>('items')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null)

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return items
    if (activeFilter === 'Owned') return items.filter((item) => item.status === 'owned')
    if (activeFilter === 'For Sale') return items.filter((item) => item.status === 'for-sale')
    return items.filter((item) => item.status === 'sold')
  }, [activeFilter, items])

  const collectionCards = useMemo<ClosetCollection[]>(
    () => [
      {
        id: 'rotation',
        name: 'On Rotation',
        description: 'Pieces you can pull straight into the builder.',
        previewItems: items.filter((item) => item.status === 'owned').slice(0, 3),
        count: items.filter((item) => item.status === 'owned').length
      },
      {
        id: 'market',
        name: 'Market Edit',
        description: 'Items currently listed, sold, or moving on.',
        previewItems: items.filter((item) => item.status !== 'owned').slice(0, 3),
        count: items.filter((item) => item.status !== 'owned').length
      },
      {
        id: 'posted',
        name: 'Posted Looks',
        description: 'Outfits saved from your closet loop.',
        previewItems: outfits.flatMap((outfit) => outfit.items).slice(0, 3),
        count: outfits.length
      }
    ],
    [items, outfits]
  )

  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-30 px-5 pb-4 pt-4 safe-top">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(12,10,9,0.96),rgba(12,10,9,0.88)_72%,transparent)]" />

        <div className="relative flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Inventory</p>
            <h1 className="font-serif text-[2rem] tracking-tight text-foreground">Closet</h1>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button className="rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <Search className="h-5 w-5" />
            </button>
            <button className="rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative mt-4 rounded-[24px] border border-white/6 bg-white/4 p-1 backdrop-blur-xl">
          <div className="grid grid-cols-3 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'rounded-[18px] px-3 py-2.5 text-sm font-medium transition-all',
                  activeTab === tab.id
                    ? 'bg-card text-foreground shadow-[0_10px_25px_rgba(0,0,0,0.18)]'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="px-4 pb-6">
        {activeTab === 'items' && (
          <section className="space-y-4">
            <div className="flex gap-2 overflow-x-auto pb-1 pt-1 scrollbar-hide">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all',
                    activeFilter === filter
                      ? 'bg-accent text-accent-foreground shadow-[0_12px_24px_rgba(216,167,121,0.18)]'
                      : 'border border-white/8 bg-white/4 text-foreground/76 backdrop-blur-xl hover:bg-white/7'
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {filteredItems.map((item) => (
                  <ClosetItemCard key={item.id} item={item} onClick={() => setSelectedItem(item)} />
                ))}
              </div>
            ) : (
              <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                <p className="text-lg font-medium text-foreground">Nothing in this filter yet</p>
                <p className="mt-2 text-sm text-muted-foreground">Save pieces from the feed and they land here instantly.</p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'outfits' && (
          <section className="space-y-4 pt-1">
            {outfits.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {outfits.map((outfit) => (
                  <article
                    key={outfit.id}
                    className="overflow-hidden rounded-[28px] border border-white/6 bg-card shadow-[0_16px_38px_rgba(0,0,0,0.22)]"
                  >
                    <div className="relative aspect-[0.78]">
                      <OutfitVisual outfit={outfit} className="absolute inset-0" />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_44%,rgba(0,0,0,0.72)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 space-y-1 px-4 pb-4">
                        <p className="text-sm font-medium leading-snug text-foreground">{outfit.caption}</p>
                        <p className="text-xs text-muted-foreground">{outfit.items.length} pieces</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                <p className="text-lg font-medium text-foreground">No outfits saved yet</p>
                <p className="mt-2 text-sm text-muted-foreground">Use Create to build looks from your closet inventory.</p>
              </div>
            )}
          </section>
        )}

        {activeTab === 'collections' && (
          <section className="space-y-4 pt-1">
            {collectionCards.map((collection) => (
              <article
                key={collection.id}
                className="overflow-hidden rounded-[28px] border border-white/6 bg-card shadow-[0_14px_36px_rgba(0,0,0,0.18)]"
              >
                <div className="relative h-40 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(216,167,121,0.18),transparent_42%),linear-gradient(180deg,rgba(21,17,15,0.96),rgba(12,10,9,0.98))]" />
                  <div className="absolute inset-x-0 bottom-0 top-0 flex items-center gap-3 px-4">
                    {collection.previewItems.length > 0 ? (
                      collection.previewItems.slice(0, 3).map((item, index) => (
                        <div
                          key={`${collection.id}-${item.id}`}
                          className="relative h-24 flex-1 overflow-hidden rounded-[20px] border border-white/6 bg-black/18"
                          style={{ marginTop: `${index * 10}px` }}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="100px"
                          />
                        </div>
                      ))
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-[24px] border border-dashed border-white/12 bg-white/[0.03]">
                        <span className="text-sm text-muted-foreground">No preview yet</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2 px-5 pb-5 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-2xl text-foreground">{collection.name}</h3>
                    <span className="rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs text-foreground/74">
                      {collection.count} {collection.id === 'posted' ? 'looks' : 'pieces'}
                    </span>
                  </div>
                  <p className="max-w-[20rem] text-sm leading-relaxed text-muted-foreground">{collection.description}</p>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          onClick={() => setSelectedItem(null)}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />

          <div
            className="relative w-full max-w-[430px] rounded-t-[30px] border border-white/8 bg-[rgba(20,16,14,0.94)] px-6 pb-10 pt-4 shadow-[0_-20px_60px_rgba(0,0,0,0.32)] backdrop-blur-2xl animate-in slide-in-from-bottom duration-300"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-white/14" />

            <button
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 rounded-full bg-white/6 p-2 text-foreground/88 transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex gap-4">
              <div className="relative h-36 w-28 overflow-hidden rounded-[22px] bg-card">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>

              <div className="space-y-3 pt-1">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Inventory Detail</p>
                  <h3 className="font-serif text-2xl text-foreground">{selectedItem.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedItem.brand}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/8 bg-white/5 px-3 py-1 text-xs text-foreground/72">
                    {selectedItem.category}
                  </span>
                  <span className="rounded-full border border-white/8 bg-white/5 px-3 py-1 text-xs text-foreground/72">
                    {selectedItem.status === 'for-sale' ? 'For Sale' : selectedItem.status === 'sold' ? 'Sold' : 'Owned'}
                  </span>
                  {selectedItem.price && (
                    <span className="rounded-full border border-accent/30 bg-accent/14 px-3 py-1 text-xs text-accent">
                      ${selectedItem.price}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedItem(null)}
              className="mt-6 w-full rounded-[22px] bg-white/7 px-4 py-4 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
