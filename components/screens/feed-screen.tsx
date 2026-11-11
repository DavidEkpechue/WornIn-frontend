'use client'

import { useMemo, useState } from 'react'
import { Bell, Search } from 'lucide-react'
import { OutfitCard } from '@/components/outfit-card'
import { currentUser } from '@/lib/data'
import type { ClothingItem, Outfit } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FeedScreenProps {
  outfits: Outfit[]
  closetItemIds: string[]
  onSaveItem?: (item: ClothingItem) => void
}

const categories = ['For You', 'Following', 'Trending', 'Streetwear', 'Minimal']

export function FeedScreen({ outfits, closetItemIds, onSaveItem }: FeedScreenProps) {
  const [activeCategory, setActiveCategory] = useState('For You')

  const filteredOutfits = useMemo(() => {
    if (activeCategory === 'For You') {
      return outfits
    }

    if (activeCategory === 'Following') {
      return outfits.filter((outfit) => outfit.user.id !== currentUser.id)
    }

    if (activeCategory === 'Trending') {
      return outfits.filter((outfit) => outfit.likes >= 220)
    }

    return outfits.filter((outfit) => outfit.tags.includes(activeCategory))
  }, [activeCategory, outfits])

  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-30 px-5 pb-4 pt-4 safe-top">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(12,10,9,0.94),rgba(12,10,9,0.84)_72%,transparent)]" />

        <div className="relative flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Discovery</p>
            <span className="font-serif text-[2rem] tracking-tight text-foreground">wornin</span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button className="rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <Search className="h-5 w-5" />
            </button>
            <button className="relative rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent shadow-[0_0_14px_rgba(216,167,121,0.85)]" />
            </button>
          </div>
        </div>

        <div className="relative mt-4 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all',
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-[0_12px_24px_rgba(241,234,223,0.12)]'
                  : 'border border-white/8 bg-white/5 text-foreground/78 backdrop-blur-xl hover:bg-white/8'
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      <main className="space-y-5 px-4 pb-6">
        {filteredOutfits.map((outfit, index) => (
          <OutfitCard
            key={outfit.id}
            outfit={outfit}
            closetItemIds={closetItemIds}
            onSaveToCloset={onSaveItem}
            priority={index === 0}
          />
        ))}
      </main>
    </div>
  )
}
