'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Heart, MessageCircle, Bookmark, Share2, X } from 'lucide-react'
import type { Outfit, ClothingItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface OutfitCardProps {
  outfit: Outfit
  onSaveToCloset?: (item: ClothingItem) => void
}

export function OutfitCard({ outfit, onSaveToCloset }: OutfitCardProps) {
  const [showItems, setShowItems] = useState(false)
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(outfit.saved)
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null)
  const [savedItemIds, setSavedItemIds] = useState<string[]>([])
  
  const handleSaveItem = (item: ClothingItem) => {
    if (!savedItemIds.includes(item.id)) {
      setSavedItemIds([...savedItemIds, item.id])
      onSaveToCloset?.(item)
    }
  }
  
  return (
    <>
      <div className="relative w-full h-[calc(100dvh-180px)] min-h-[500px] rounded-3xl overflow-hidden snap-start">
        {/* Full-bleed outfit image */}
        <Image
          src={outfit.image}
          alt={outfit.caption}
          fill
          className="object-cover"
          priority
        />
        
        {/* Strong bottom gradient - content sits on this */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 via-30% to-transparent pointer-events-none" />
        
        {/* Top: User info with subtle blur pill */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-foreground/20">
              <Image
                src={outfit.user.avatar}
                alt={outfit.user.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="glass-subtle px-3 py-1.5 rounded-full">
              <span className="text-sm font-medium text-foreground">{outfit.user.username}</span>
            </div>
          </div>
          
          {/* Item markers toggle - pill button */}
          <button
            onClick={() => setShowItems(!showItems)}
            className={cn(
              'glass-subtle px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300',
              showItems ? 'bg-accent text-accent-foreground' : 'text-foreground'
            )}
          >
            {outfit.items.length} items
          </button>
        </div>
        
        {/* Item markers - subtle dots on clothing that open bottom sheet */}
        {showItems && (
          <div className="absolute inset-0 pointer-events-none">
            {outfit.items.map((item, index) => {
              const positions = [
                { top: '35%', left: '45%' },
                { top: '55%', left: '50%' },
                { top: '25%', left: '55%' },
                { top: '70%', left: '40%' }
              ]
              const pos = positions[index % positions.length]
              
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={cn(
                    'absolute w-7 h-7 rounded-full pointer-events-auto transition-all duration-300',
                    'bg-foreground/90 backdrop-blur-sm border-2 border-background',
                    'flex items-center justify-center shadow-lg',
                    'hover:scale-110 active:scale-95'
                  )}
                  style={{ top: pos.top, left: pos.left }}
                >
                  <span className="w-2 h-2 rounded-full bg-background" />
                </button>
              )
            })}
          </div>
        )}
        
        {/* Bottom: Caption, tags, actions - on gradient */}
        <div className="absolute bottom-0 left-0 right-0 p-5 space-y-4">
          {/* Caption */}
          <p className="text-foreground text-lg leading-relaxed max-w-[85%] text-balance">
            {outfit.caption}
          </p>
          
          {/* Tags - glassmorphism pills */}
          <div className="flex flex-wrap gap-2">
            {outfit.tags.map((tag) => (
              <span 
                key={tag}
                className="glass-subtle px-3 py-1 rounded-full text-xs font-medium text-foreground/90"
              >
                {tag}
              </span>
            ))}
          </div>
          
          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-5">
              <button 
                onClick={() => setLiked(!liked)}
                className="flex items-center gap-2 group"
              >
                <Heart 
                  className={cn(
                    'w-6 h-6 transition-all duration-300',
                    liked 
                      ? 'fill-accent text-accent scale-110' 
                      : 'text-foreground group-hover:text-accent'
                  )} 
                />
                <span className="text-sm text-muted-foreground">
                  {liked ? outfit.likes + 1 : outfit.likes}
                </span>
              </button>
              
              <button className="flex items-center gap-2 group">
                <MessageCircle className="w-6 h-6 text-foreground group-hover:text-accent transition-colors" />
                <span className="text-sm text-muted-foreground">{outfit.comments}</span>
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full hover:bg-secondary/50 transition-colors">
                <Share2 className="w-5 h-5 text-foreground" />
              </button>
              <button 
                onClick={() => setSaved(!saved)}
                className="p-2 rounded-full hover:bg-secondary/50 transition-colors"
              >
                <Bookmark 
                  className={cn(
                    'w-5 h-5 transition-all duration-300',
                    saved ? 'fill-accent text-accent' : 'text-foreground'
                  )} 
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Sheet for selected item - NOT a floating popup */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center"
          onClick={() => setSelectedItem(null)}
        >
          {/* Blurred dark backdrop */}
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          
          {/* Bottom sheet */}
          <div 
            className="relative w-full max-w-[430px] bg-card rounded-t-3xl p-6 pb-10 space-y-5 animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="w-12 h-1 rounded-full bg-muted mx-auto" />
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <X className="w-4 h-4 text-foreground" />
            </button>
            
            {/* Item details */}
            <div className="flex gap-4">
              <div className="relative w-24 h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-secondary">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 space-y-2 pt-1">
                <h3 className="font-serif text-xl text-foreground">{selectedItem.name}</h3>
                <p className="text-muted-foreground">{selectedItem.brand}</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                  {selectedItem.category}
                </span>
              </div>
            </div>
            
            {/* Actions */}
            <button 
              onClick={() => {
                handleSaveItem(selectedItem)
                setSelectedItem(null)
              }}
              disabled={savedItemIds.includes(selectedItem.id)}
              className={cn(
                'w-full py-3.5 rounded-2xl font-medium transition-all',
                savedItemIds.includes(selectedItem.id)
                  ? 'bg-secondary text-muted-foreground'
                  : 'bg-accent text-accent-foreground hover:opacity-90'
              )}
            >
              {savedItemIds.includes(selectedItem.id) ? 'Saved to Closet' : 'Save to Closet'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
