'use client'

import Image from 'next/image'
import type { ClothingItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ClosetItemCardProps {
  item: ClothingItem
  onClick?: () => void
}

const statusStyles = {
  owned: {
    bg: 'bg-white/10',
    text: 'text-foreground/86',
    label: 'Owned'
  },
  'for-sale': {
    bg: 'bg-accent/16',
    text: 'text-accent',
    label: 'For Sale'
  },
  sold: {
    bg: 'bg-white/6',
    text: 'text-muted-foreground',
    label: 'Sold'
  }
}

export function ClosetItemCard({ item, onClick }: ClosetItemCardProps) {
  const status = statusStyles[item.status]

  return (
    <button
      onClick={onClick}
      className="group w-full text-left transition-transform duration-300 hover:scale-[1.015] active:scale-[0.985]"
    >
      <div className="overflow-hidden rounded-[24px] border border-white/6 bg-card shadow-[0_14px_35px_rgba(0,0,0,0.16)]">
        <div className="relative aspect-[0.8] overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 430px) 45vw, 180px"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.42)_100%)]" />

          <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
            <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-xl', status.bg, status.text)}>
              {status.label}
            </span>

            {item.status === 'for-sale' && item.price && (
              <span className="rounded-full border border-white/8 bg-black/18 px-2.5 py-1 text-[11px] font-medium text-foreground/88 backdrop-blur-xl">
                ${item.price}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1 px-3.5 pb-4 pt-3">
          <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>{item.brand}</span>
            <span>{item.category}</span>
          </div>
        </div>
      </div>
    </button>
  )
}
