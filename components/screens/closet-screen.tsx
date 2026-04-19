'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Search, Filter, X } from 'lucide-react'
import { closetItems, collections, feedOutfits, currentUser } from '@/lib/data'
import { ClosetItemCard } from '@/components/closet-item-card'
import type { ClosetTab, ClothingItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ClosetScreenProps {
  savedItems?: ClothingItem[]
  onAddItem?: () => void
}

const tabs: { id: ClosetTab; label: string }[] = [
  { id: 'items', label: 'Items' },
  { id: 'outfits', label: 'Outfits' },
  { id: 'collections', label: 'Collections' }
]

export function ClosetScreen({ savedItems = [], onAddItem }: ClosetScreenProps) {
  const [activeTab, setActiveTab] = useState<ClosetTab>('items')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null)
  
  const allItems = [...closetItems, ...savedItems]
  const userOutfits = feedOutfits.filter(o => o.user.id === currentUser.id)
  
  const filters = ['All', 'Owned', 'For Sale', 'Sold']
  
  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-4 pb-3 safe-top bg-background">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-serif text-2xl tracking-tight text-foreground">My Closet</h1>
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-xl bg-secondary transition-colors hover:bg-secondary/80">
              <Search className="w-5 h-5 text-foreground" />
            </button>
            <button className="p-2.5 rounded-xl bg-secondary transition-colors hover:bg-secondary/80">
              <Filter className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-2xl bg-secondary/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200',
                activeTab === tab.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>
      
      <main className="px-4 pb-32">
        {/* ITEMS TAB */}
        {activeTab === 'items' && (
          <>
            {/* Status filter chips */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide py-4 -mx-4 px-4">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'px-4 py-2 rounded-xl whitespace-nowrap text-sm font-medium transition-all',
                    activeFilter === filter
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-secondary/50 text-foreground hover:bg-secondary'
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
            
            {/* Items Grid - clean 2 columns */}
            <div className="grid grid-cols-2 gap-4">
              {allItems
                .filter(item => {
                  if (activeFilter === 'All') return true
                  if (activeFilter === 'Owned') return item.status === 'owned'
                  if (activeFilter === 'For Sale') return item.status === 'for-sale'
                  if (activeFilter === 'Sold') return item.status === 'sold'
                  return true
                })
                .map((item) => (
                  <ClosetItemCard
                    key={item.id}
                    item={item}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
            </div>
            
            {/* Empty state */}
            {allItems.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-foreground font-medium mb-1">Your closet is empty</p>
                <p className="text-sm text-muted-foreground text-center">
                  Add items from outfits in the feed
                </p>
              </div>
            )}
          </>
        )}
        
        {/* OUTFITS TAB */}
        {activeTab === 'outfits' && (
          <div className="pt-4 space-y-4">
            {userOutfits.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {userOutfits.map((outfit) => (
                  <div 
                    key={outfit.id} 
                    className="relative aspect-[3/4] rounded-2xl overflow-hidden group"
                  >
                    <Image
                      src={outfit.image}
                      alt={outfit.caption}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-sm font-medium text-foreground truncate mb-0.5">
                        {outfit.caption}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {outfit.items.length} items
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-foreground font-medium mb-1">No outfits yet</p>
                <p className="text-sm text-muted-foreground text-center">
                  Use the Create button to build your first outfit
                </p>
              </div>
            )}
          </div>
        )}
        
        {/* COLLECTIONS TAB */}
        {activeTab === 'collections' && (
          <div className="pt-4 space-y-3">
            {collections.slice(1).map((collection, index) => {
              // Get preview items for this collection (mock)
              const previewItems = allItems.slice(index * 2, index * 2 + 3)
              
              return (
                <button 
                  key={collection}
                  className="w-full bg-card rounded-2xl p-4 flex items-center gap-4 group hover:bg-secondary/50 transition-all"
                >
                  {/* Collection preview - stacked images */}
                  <div className="relative w-16 h-20 flex-shrink-0">
                    {previewItems.length > 0 ? (
                      previewItems.slice(0, 3).map((item, i) => (
                        <div
                          key={item.id}
                          className="absolute rounded-xl overflow-hidden border-2 border-card"
                          style={{
                            width: '48px',
                            height: '60px',
                            left: `${i * 8}px`,
                            top: `${i * 4}px`,
                            zIndex: 3 - i
                          }}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))
                    ) : (
                      <div className="w-12 h-16 rounded-xl bg-secondary flex items-center justify-center">
                        <span className="font-serif text-xl text-muted-foreground">
                          {collection[0]}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Collection info */}
                  <div className="flex-1 text-left">
                    <p className="font-medium text-foreground">{collection}</p>
                    <p className="text-sm text-muted-foreground">
                      {Math.floor(Math.random() * 8) + 2} items
                    </p>
                  </div>
                  
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors text-lg">
                    &rarr;
                  </span>
                </button>
              )
            })}
            
            {/* Add collection button */}
            <button className="w-full py-4 rounded-2xl border-2 border-dashed border-muted hover:border-muted-foreground transition-colors flex items-center justify-center gap-2">
              <Plus className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground font-medium">New Collection</span>
            </button>
          </div>
        )}
      </main>
      
      {/* Floating Add Button - on items tab */}
      {activeTab === 'items' && (
        <button
          onClick={onAddItem}
          className="fixed bottom-28 right-5 w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/25 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}
      
      {/* Item Detail Bottom Sheet */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center"
          onClick={() => setSelectedItem(null)}
        >
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          <div 
            className="relative w-full max-w-[430px] bg-card rounded-t-3xl p-6 pb-10 space-y-5 animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 rounded-full bg-muted mx-auto" />
            
            {/* Close button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <X className="w-4 h-4 text-foreground" />
            </button>
            
            <div className="flex gap-4">
              <div className="relative w-28 h-36 rounded-2xl overflow-hidden flex-shrink-0 bg-secondary">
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
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                    {selectedItem.category}
                  </span>
                  <span className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium',
                    selectedItem.status === 'owned' && 'bg-accent/20 text-accent',
                    selectedItem.status === 'for-sale' && 'bg-green-500/20 text-green-400',
                    selectedItem.status === 'sold' && 'bg-muted text-muted-foreground'
                  )}>
                    {selectedItem.status === 'owned' && 'Owned'}
                    {selectedItem.status === 'for-sale' && 'For Sale'}
                    {selectedItem.status === 'sold' && 'Sold'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex-1 py-3 px-4 rounded-2xl bg-accent text-accent-foreground font-medium transition-all hover:opacity-90">
                Use in Outfit
              </button>
              <button className="flex-1 py-3 px-4 rounded-2xl bg-secondary text-foreground font-medium transition-all hover:bg-secondary/80">
                Edit Item
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
