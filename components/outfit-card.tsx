'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Bookmark, Heart, MessageCircle, Share2, X } from 'lucide-react'
import { OutfitVisual } from '@/components/outfit-visual'
import type { ClothingItem, Outfit } from '@/lib/types'
import { cn } from '@/lib/utils'

interface OutfitCardProps {
  outfit: Outfit
  closetItemIds: string[]
  onSaveToCloset?: (item: ClothingItem) => void
  priority?: boolean
}

const fallbackMarkerPositions = [
  { top: '33%', left: '46%' },
  { top: '55%', left: '51%' },
  { top: '70%', left: '44%' },
  { top: '48%', left: '69%' }
]

export function OutfitCard({
  outfit,
  closetItemIds,
  onSaveToCloset,
  priority = false,
}: OutfitCardProps) {
  const [markersVisible, setMarkersVisible] = useState(false)
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(outfit.saved)
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null)

  const markerLookup = useMemo(
    () =>
      new Map(
        (outfit.markers ?? []).map((marker) => [
          marker.itemId,
          { top: marker.top, left: marker.left }
        ])
      ),
    [outfit.markers]
  )

  const isSelectedItemSaved = selectedItem ? closetItemIds.includes(selectedItem.id) : false

  return (
    <>
      <article
        className="relative h-[calc(100dvh-12.25rem)] min-h-[560px] snap-start overflow-hidden rounded-[28px] border border-white/6 bg-card shadow-[0_18px_50px_rgba(0,0,0,0.32)]"
        onClick={() => setMarkersVisible((visible) => !visible)}
      >
        <OutfitVisual
          outfit={outfit}
          className="absolute inset-0"
          priority={priority}
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.18)_28%,rgba(0,0,0,0.76)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_30%)]" />

        <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between">
          <div
            className="flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-3 py-2 backdrop-blur-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-white/18">
              <Image
                src={outfit.user.avatar}
                alt={outfit.user.name}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>

            <div className="leading-tight">
              <p className="text-sm font-medium text-foreground">{outfit.user.username}</p>
              <p className="text-xs text-muted-foreground/90">{outfit.user.name}</p>
            </div>
          </div>

          <button
            onClick={(event) => {
              event.stopPropagation()
              setMarkersVisible((visible) => !visible)
            }}
            className={cn(
              'rounded-full border px-3.5 py-2 text-xs font-medium tracking-[0.16em] uppercase transition-all',
              markersVisible
                ? 'border-accent/40 bg-accent/90 text-accent-foreground shadow-[0_10px_24px_rgba(216,167,121,0.28)]'
                : 'border-white/10 bg-black/22 text-foreground/92 backdrop-blur-xl'
            )}
          >
            {markersVisible ? 'Hide Pieces' : `${outfit.items.length} Pieces`}
          </button>
        </div>

        {markersVisible && (
          <div className="absolute inset-0 z-10">
            {outfit.items.map((item, index) => {
              const marker = markerLookup.get(item.id) ?? fallbackMarkerPositions[index % fallbackMarkerPositions.length]

              return (
                <button
                  key={item.id}
                  onClick={(event) => {
                    event.stopPropagation()
                    setSelectedItem(item)
                  }}
                  className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-white/18 bg-white/90 shadow-[0_14px_28px_rgba(0,0,0,0.24)] transition-transform duration-200 hover:scale-105"
                  style={{ top: marker.top, left: marker.left }}
                  aria-label={`View ${item.name}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-background" />
                </button>
              )
            })}
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 z-10 space-y-4 px-5 pb-5 pt-16">
          <div className="space-y-3">
            <p className="max-w-[80%] text-[1.55rem] font-medium leading-tight text-foreground">
              {outfit.caption}
            </p>

            <div className="flex flex-wrap gap-2">
              {outfit.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-black/22 px-3 py-1 text-xs text-foreground/72 backdrop-blur-xl"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            className="flex items-center justify-between rounded-[22px] border border-white/8 bg-black/18 px-4 py-3 backdrop-blur-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-5">
              <button
                onClick={(event) => {
                  event.stopPropagation()
                  setLiked((value) => !value)
                }}
                className="flex items-center gap-2 text-sm"
              >
                <Heart
                  className={cn(
                    'h-5 w-5 transition-all',
                    liked ? 'fill-accent text-accent' : 'text-foreground'
                  )}
                />
                <span className="text-foreground/86">{liked ? outfit.likes + 1 : outfit.likes}</span>
              </button>

              <button
                onClick={(event) => event.stopPropagation()}
                className="flex items-center gap-2 text-sm text-foreground/86"
              >
                <MessageCircle className="h-5 w-5 text-foreground" />
                <span>{outfit.comments}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={(event) => event.stopPropagation()}
                className="rounded-full p-2 text-foreground transition-colors hover:bg-white/8"
              >
                <Share2 className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={(event) => {
                  event.stopPropagation()
                  setSaved((value) => !value)
                }}
                className="rounded-full p-2 text-foreground transition-colors hover:bg-white/8"
              >
                <Bookmark className={cn('h-4.5 w-4.5', saved && 'fill-accent text-accent')} />
              </button>
            </div>
          </div>
        </div>
      </article>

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
              <div className="relative h-32 w-24 overflow-hidden rounded-[22px] bg-card">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>

              <div className="space-y-3 pt-1">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Closet Piece</p>
                  <h3 className="font-serif text-2xl text-foreground">{selectedItem.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedItem.brand}</p>
                </div>

                <span className="inline-flex rounded-full border border-white/8 bg-white/5 px-3 py-1 text-xs text-foreground/72">
                  {selectedItem.category}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                if (!isSelectedItemSaved) {
                  onSaveToCloset?.(selectedItem)
                }
              }}
              disabled={isSelectedItemSaved}
              className={cn(
                'mt-6 w-full rounded-[22px] px-4 py-4 text-sm font-medium transition-all',
                isSelectedItemSaved
                  ? 'bg-white/7 text-muted-foreground'
                  : 'bg-accent text-accent-foreground shadow-[0_12px_28px_rgba(216,167,121,0.26)] hover:opacity-92'
              )}
            >
              {isSelectedItemSaved ? 'In Closet' : 'Save to Closet'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
