'use client'

import Image from 'next/image'
import type { ClothingItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ClosetItemCardProps {
  item: ClothingItem
  onClick?: () => void
}

const statusStyles = {
  'owned': {
    bg: 'bg-secondary',
    text: 'text-secondary-foreground',
    label: 'Owned'
  },
  'for-sale': {
    bg: 'bg-accent/20',
    text: 'text-accent',
    label: 'For Sale'
  },
  'sold': {
    bg: 'bg-muted',
    text: 'text-muted-foreground',
    label: 'Sold'
  }
}

export function ClosetItemCard({ item, onClick }: ClosetItemCardProps) {
  const status = statusStyles[item.status]
  
  return (
    <button
      onClick={onClick}
      className="group w-full text-left space-y-2.5 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-card">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Status badge */}
        <div className="absolute top-2.5 right-2.5">
          <span className={cn(
            'px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm',
            status.bg,
            status.text
          )}>
            {status.label}
          </span>
        </div>
        
        {/* Price tag for items for sale */}
        {item.status === 'for-sale' && item.price && (
          <div className="absolute bottom-2.5 left-2.5">
            <span className="glass px-3 py-1.5 rounded-full text-sm font-semibold text-foreground">
              ${item.price}
            </span>
          </div>
        )}
      </div>
      
      {/* Item info */}
      <div className="space-y-0.5 px-0.5">
        <p className="font-medium text-foreground text-sm truncate">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.brand}</p>
      </div>
    </button>
  )
}
