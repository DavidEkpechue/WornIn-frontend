'use client'

import { useState } from 'react'
import { Bell, Search } from 'lucide-react'
import { feedOutfits } from '@/lib/data'
import { OutfitCard } from '@/components/outfit-card'
import type { ClothingItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FeedScreenProps {
  onSaveItem?: (item: ClothingItem) => void
}

const categories = ['For You', 'Following', 'Trending', 'Streetwear', 'Minimal']

export function FeedScreen({ onSaveItem }: FeedScreenProps) {
  const [savedItems, setSavedItems] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState('For You')
  
  const handleSaveToCloset = (item: ClothingItem) => {
    if (!savedItems.includes(item.id)) {
      setSavedItems([...savedItems, item.id])
      onSaveItem?.(item)
    }
  }
  
  return (
    <div className="min-h-dvh bg-background">
      {/* Header - minimal, floating feel */}
      <header className="sticky top-0 z-40 px-5 pt-4 pb-3 safe-top bg-gradient-to-b from-background via-background/95 to-transparent">
        <div className="flex items-center justify-between">
          <span className="font-serif text-2xl tracking-wider text-foreground">wornin</span>
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-xl glass-subtle transition-colors hover:bg-secondary">
              <Search className="w-5 h-5 text-foreground" size={20} />
            </button>
            <button className="p-2.5 rounded-xl glass-subtle transition-colors hover:bg-secondary relative">
              <Bell size={20} className="text-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent" />
            </button>
          </div>
        </div>
      </header>
      
      {/* Feed content */}
      <main className="px-4 pb-32 space-y-5">
        {/* Category filter chips - horizontal scroll */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1 -mx-4 px-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-4 py-2 rounded-xl whitespace-nowrap text-sm font-medium transition-all duration-200',
                activeCategory === category 
                  ? 'bg-primary text-primary-foreground' 
                  : 'glass-subtle text-foreground hover:bg-secondary'
              )}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Hint for item discovery */}
        <p className="text-xs text-muted-foreground text-center">
          Tap &quot;items&quot; on any outfit to discover pieces
        </p>
        
        {/* Outfit cards with subtle snap scroll */}
        <div className="space-y-6 snap-y-mandatory">
          {feedOutfits.map((outfit) => (
            <OutfitCard
              key={outfit.id}
              outfit={outfit}
              onSaveToCloset={handleSaveToCloset}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
