'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Check, ChevronRight, Trash2, X } from 'lucide-react'
import { OutfitVisual } from '@/components/outfit-visual'
import { slotLabels } from '@/lib/data'
import type { ClothingItem, EquippedOutfit, Outfit, SlotType } from '@/lib/types'
import { cn } from '@/lib/utils'

interface BuilderScreenProps {
  closetItems: ClothingItem[]
  onSaveOutfit?: (outfit: EquippedOutfit) => Outfit | null
  onPostOutfit?: (outfit: EquippedOutfit) => Outfit | null
}

const slotOrder: SlotType[] = ['headwear', 'top', 'bottom', 'shoes', 'accessories']

export function BuilderScreen({ closetItems, onSaveOutfit, onPostOutfit }: BuilderScreenProps) {
  const [equippedOutfit, setEquippedOutfit] = useState<EquippedOutfit>({})
  const [activeSlot, setActiveSlot] = useState<SlotType | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  const selectedItems = useMemo(
    () => slotOrder.flatMap((slot) => (equippedOutfit[slot] ? [equippedOutfit[slot]] : [])),
    [equippedOutfit]
  )

  const itemsBySlot = useMemo(
    () =>
      slotOrder.reduce<Record<SlotType, ClothingItem[]>>(
        (groups, slot) => ({
          ...groups,
          [slot]: closetItems.filter((item) => item.slot === slot)
        }),
        {
          headwear: [],
          top: [],
          bottom: [],
          shoes: [],
          accessories: []
        }
      ),
    [closetItems]
  )

  const handleSelectItem = (item: ClothingItem) => {
    if (!item.slot) return

    setEquippedOutfit((previous) => ({
      ...previous,
      [item.slot!]: item
    }))
    setFeedback(null)
    setActiveSlot(null)
  }

  const handleClearOutfit = () => {
    setEquippedOutfit({})
    setFeedback('Builder cleared.')
  }

  const handleSave = () => {
    const savedOutfit = onSaveOutfit?.(equippedOutfit)
    setFeedback(savedOutfit ? 'Saved to your outfit library.' : 'Add at least one piece to save.')
  }

  const handlePost = () => {
    const postedOutfit = onPostOutfit?.(equippedOutfit)
    setFeedback(postedOutfit ? null : 'Add at least one piece before posting.')
  }

  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-30 px-5 pb-4 pt-4 safe-top">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(12,10,9,0.96),rgba(12,10,9,0.88)_72%,transparent)]" />

        <div className="relative flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Creation</p>
            <h1 className="font-serif text-[2rem] tracking-tight text-foreground">Create Outfit</h1>
          </div>

          <span className="rounded-full border border-white/8 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground/74 backdrop-blur-xl">
            {selectedItems.length}/5 slots
          </span>
        </div>
      </header>

      <main className="space-y-5 px-4 pb-6">
        <section className="overflow-hidden rounded-[30px] border border-white/6 bg-card shadow-[0_18px_48px_rgba(0,0,0,0.3)]">
          <div className="relative aspect-[0.8] overflow-hidden">
            <OutfitVisual items={selectedItems} mode="preview" className="absolute inset-0 transition-opacity duration-300" />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between px-5 pb-8 pt-5">
              <div className="rounded-full border border-white/8 bg-black/18 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-xl">
                Live Preview
              </div>

              <div className="rounded-full border border-white/8 bg-black/18 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground/74 backdrop-blur-xl">
                Pulls from Closet
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 space-y-4 px-5 pb-5 pt-16">
              <div className="space-y-1">
                <p className="text-xl font-medium leading-tight text-foreground">
                  {selectedItems.length > 0 ? 'Refining the silhouette in real time' : 'Select pieces to build the look'}
                </p>
                <p className="max-w-[18rem] text-sm leading-relaxed text-muted-foreground">
                  Tap a slot, choose a saved piece, and the preview updates immediately.
                </p>
              </div>

              <div className="grid grid-cols-[1fr_1fr] gap-3">
                <button
                  onClick={handleSave}
                  className="rounded-[22px] bg-white/8 px-4 py-3.5 text-sm font-medium text-foreground backdrop-blur-xl transition-colors hover:bg-white/12"
                >
                  Save Outfit
                </button>
                <button
                  onClick={handlePost}
                  className="rounded-[22px] bg-accent px-4 py-3.5 text-sm font-medium text-accent-foreground shadow-[0_12px_28px_rgba(216,167,121,0.26)] transition-opacity hover:opacity-92"
                >
                  Post Outfit
                </button>
              </div>

              <button
                onClick={handleClearOutfit}
                disabled={selectedItems.length === 0}
                className={cn(
                  'flex w-full items-center justify-center gap-2 rounded-[22px] px-4 py-3 text-sm font-medium transition-colors',
                  selectedItems.length === 0
                    ? 'bg-white/[0.04] text-muted-foreground'
                    : 'bg-white/5 text-foreground hover:bg-white/9'
                )}
              >
                <Trash2 className="h-4 w-4" />
                Clear Outfit
              </button>
            </div>
          </div>
        </section>

        {feedback && (
          <div className="rounded-[22px] border border-white/8 bg-white/4 px-4 py-3 text-sm text-foreground/82 backdrop-blur-xl">
            {feedback}
          </div>
        )}

        <section className="space-y-3">
          <div className="px-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Equipment Slots</p>
          </div>

          {slotOrder.map((slot) => {
            const equippedItem = equippedOutfit[slot]
            const availableItems = itemsBySlot[slot]
            const hasItems = availableItems.length > 0

            return (
              <button
                key={slot}
                onClick={() => setActiveSlot(slot)}
                className={cn(
                  'flex w-full items-center gap-4 rounded-[26px] border px-4 py-4 text-left transition-all duration-200',
                  activeSlot === slot
                    ? 'border-accent/34 bg-accent/[0.08] shadow-[0_12px_34px_rgba(216,167,121,0.12)]'
                    : 'border-white/6 bg-card hover:bg-white/[0.03]',
                  !hasItems && 'opacity-80'
                )}
              >
                <div
                  className={cn(
                    'relative flex h-20 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded-[20px]',
                    equippedItem ? 'bg-white/[0.04]' : 'border border-dashed border-white/10 bg-white/[0.02]'
                  )}
                >
                  {equippedItem ? (
                    <Image
                      src={equippedItem.image}
                      alt={equippedItem.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  ) : (
                    <span className="text-2xl text-muted-foreground/50">+</span>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{slotLabels[slot]}</p>
                  {equippedItem ? (
                    <>
                      <p className="truncate text-base font-medium text-foreground">{equippedItem.name}</p>
                      <p className="truncate text-sm text-muted-foreground">{equippedItem.brand}</p>
                    </>
                  ) : (
                    <>
                      <p className="text-base font-medium text-foreground">{hasItems ? 'Tap to select' : 'No pieces yet'}</p>
                      <p className="text-sm text-muted-foreground">
                        {hasItems
                          ? `${availableItems.length} saved ${availableItems.length === 1 ? 'piece' : 'pieces'} available`
                          : 'Save more from the feed to unlock this slot.'}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  {equippedItem && (
                    <span className="rounded-full border border-accent/30 bg-accent/14 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-accent">
                      Selected
                    </span>
                  )}
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </button>
            )
          })}
        </section>
      </main>

      {activeSlot && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          onClick={() => setActiveSlot(null)}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />

          <div
            className="relative w-full max-w-[430px] rounded-t-[30px] border border-white/8 bg-[rgba(20,16,14,0.94)] px-6 pb-10 pt-4 shadow-[0_-20px_60px_rgba(0,0,0,0.32)] backdrop-blur-2xl animate-in slide-in-from-bottom duration-300"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-white/14" />

            <button
              onClick={() => setActiveSlot(null)}
              className="absolute right-4 top-4 rounded-full bg-white/6 p-2 text-foreground/88 transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-1 pb-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Select Piece</p>
              <h3 className="font-serif text-2xl text-foreground">{slotLabels[activeSlot]}</h3>
            </div>

            {itemsBySlot[activeSlot].length > 0 ? (
              <div className="grid max-h-[52vh] grid-cols-2 gap-3 overflow-y-auto pb-3 scrollbar-hide">
                {itemsBySlot[activeSlot].map((item) => {
                  const isSelected = equippedOutfit[activeSlot]?.id === item.id

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectItem(item)}
                      className={cn(
                        'overflow-hidden rounded-[24px] border bg-card text-left transition-all',
                        isSelected
                          ? 'border-accent/36 shadow-[0_14px_32px_rgba(216,167,121,0.16)]'
                          : 'border-white/6 hover:bg-white/[0.03]'
                      )}
                    >
                      <div className="relative aspect-[0.8] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 430px) 42vw, 180px"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.62)_100%)]" />

                        {isSelected && (
                          <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_10px_18px_rgba(216,167,121,0.26)]">
                            <Check className="h-4 w-4" />
                          </div>
                        )}
                      </div>

                      <div className="space-y-1 px-3.5 pb-4 pt-3">
                        <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{item.brand}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-white/10 bg-white/[0.03] px-5 py-10 text-center">
                <p className="text-base font-medium text-foreground">Nothing saved for this slot yet</p>
                <p className="mt-2 text-sm text-muted-foreground">Discover items in the feed, then come back to build.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
