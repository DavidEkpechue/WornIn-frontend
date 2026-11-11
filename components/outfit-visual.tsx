'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { ClothingItem, Outfit, SlotType } from '@/lib/types'

interface OutfitVisualProps {
  outfit?: Pick<Outfit, 'image' | 'items'>
  items?: ClothingItem[]
  className?: string
  priority?: boolean
  mode?: 'card' | 'preview'
}

const slotPositions: Record<SlotType, string> = {
  headwear: 'top-[10%] left-1/2 h-[18%] w-[24%] -translate-x-1/2',
  top: 'top-[19%] left-1/2 h-[38%] w-[52%] -translate-x-1/2',
  bottom: 'bottom-[18%] left-1/2 h-[34%] w-[42%] -translate-x-1/2',
  shoes: 'bottom-[8%] left-1/2 h-[14%] w-[34%] -translate-x-1/2',
  accessories: 'bottom-[22%] right-[10%] h-[22%] w-[22%]'
}

export function OutfitVisual({
  outfit,
  items,
  className,
  priority = false,
  mode = 'card',
}: OutfitVisualProps) {
  const visualItems = items ?? outfit?.items ?? []

  if (outfit?.image) {
    return (
      <div className={cn('relative overflow-hidden bg-card', className)}>
        <Image
          src={outfit.image}
          alt=""
          fill
          priority={priority}
          className="object-cover"
          sizes="(max-width: 430px) 100vw, 430px"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(230,192,152,0.16),transparent_42%),linear-gradient(180deg,rgba(20,16,14,0.98),rgba(11,8,8,0.98))]',
        className
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_18%,rgba(0,0,0,0.28)_78%,rgba(0,0,0,0.62))]" />
      <div className="absolute inset-x-[18%] top-[10%] h-[60%] rounded-full bg-accent/8 blur-3xl" />
      <div className="absolute inset-x-[32%] bottom-[18%] h-[30%] rounded-full bg-foreground/6 blur-3xl" />

      {visualItems.length > 0 ? (
        visualItems.map((item) => {
          const slotClass = item.slot ? slotPositions[item.slot] : slotPositions.accessories

          return (
            <div
              key={item.id}
              className={cn(
                'absolute transition-all duration-300 ease-out',
                slotClass,
                mode === 'preview' && 'drop-shadow-[0_18px_45px_rgba(0,0,0,0.45)]'
              )}
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-contain"
                sizes="(max-width: 430px) 60vw, 240px"
              />
            </div>
          )
        })
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
          <div className="h-24 w-24 rounded-full border border-white/8 bg-white/4" />
          <div className="space-y-1">
            <p className="text-base font-medium text-foreground">Start building the look</p>
            <p className="text-sm text-muted-foreground">Select pieces and the preview updates instantly.</p>
          </div>
        </div>
      )}
    </div>
  )
}
