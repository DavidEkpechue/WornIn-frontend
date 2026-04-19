'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, X, Check, Trash2, Share2, Save } from 'lucide-react'
import { closetItems, slotLabels } from '@/lib/data'
import type { ClothingItem, SlotType, EquippedOutfit } from '@/lib/types'
import { cn } from '@/lib/utils'

interface BuilderScreenProps {
  savedItems?: ClothingItem[]
  onPostOutfit?: (outfit: EquippedOutfit) => void
}

const slotOrder: SlotType[] = ['headwear', 'top', 'bottom', 'shoes', 'accessories']

export function BuilderScreen({ savedItems = [], onPostOutfit }: BuilderScreenProps) {
  const [equippedOutfit, setEquippedOutfit] = useState<EquippedOutfit>({})
  const [activeSlot, setActiveSlot] = useState<SlotType | null>(null)
  
  const allItems = [...closetItems, ...savedItems]
  
  const getItemsForSlot = (slot: SlotType) => {
    return allItems.filter(item => item.slot === slot)
  }
  
  const handleEquipItem = (item: ClothingItem) => {
    if (item.slot) {
      setEquippedOutfit(prev => ({
        ...prev,
        [item.slot!]: item
      }))
      setActiveSlot(null)
    }
  }
  
  const handleUnequipSlot = (slot: SlotType) => {
    setEquippedOutfit(prev => {
      const updated = { ...prev }
      delete updated[slot]
      return updated
    })
  }
  
  const handleClearOutfit = () => {
    setEquippedOutfit({})
  }
  
  const equippedCount = Object.keys(equippedOutfit).length
  
  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-4 pb-3 safe-top bg-background">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl tracking-tight text-foreground">Create Outfit</h1>
          {equippedCount > 0 && (
            <button 
              onClick={handleClearOutfit}
              className="p-2.5 rounded-xl bg-secondary transition-colors hover:bg-secondary/80"
            >
              <Trash2 className="w-5 h-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </header>
      
      <main className="px-5 pb-32">
        {/* Live Outfit Preview - large and prominent */}
        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-b from-secondary/30 to-secondary/10 mb-6">
          {equippedCount > 0 ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Layered equipped items */}
                {equippedOutfit.headwear && (
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-95">
                    <div className="relative w-24 h-24">
                      <Image
                        src={equippedOutfit.headwear.image}
                        alt={equippedOutfit.headwear.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  </div>
                )}
                {equippedOutfit.top && (
                  <div className="absolute top-24 left-1/2 -translate-x-1/2 opacity-95">
                    <div className="relative w-36 h-44">
                      <Image
                        src={equippedOutfit.top.image}
                        alt={equippedOutfit.top.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  </div>
                )}
                {equippedOutfit.bottom && (
                  <div className="absolute bottom-24 left-1/2 -translate-x-1/2 opacity-95">
                    <div className="relative w-32 h-40">
                      <Image
                        src={equippedOutfit.bottom.image}
                        alt={equippedOutfit.bottom.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  </div>
                )}
                {equippedOutfit.shoes && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-95">
                    <div className="relative w-28 h-20">
                      <Image
                        src={equippedOutfit.shoes.image}
                        alt={equippedOutfit.shoes.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  </div>
                )}
                {equippedOutfit.accessories && (
                  <div className="absolute bottom-20 right-8 opacity-95">
                    <div className="relative w-20 h-24">
                      <Image
                        src={equippedOutfit.accessories.image}
                        alt={equippedOutfit.accessories.name}
                        fill
                        className="object-contain drop-shadow-lg"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center">
                <Plus className="w-10 h-10 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-medium mb-1">Build Your Fit</p>
                <p className="text-sm text-muted-foreground">Tap slots below to add pieces</p>
              </div>
            </div>
          )}
          
          {/* Action buttons overlay */}
          {equippedCount > 0 && (
            <div className="absolute bottom-4 left-4 right-4 flex gap-3">
              <button 
                onClick={() => onPostOutfit?.(equippedOutfit)}
                className="flex-1 py-3.5 rounded-2xl bg-accent text-accent-foreground font-medium flex items-center justify-center gap-2 transition-all hover:opacity-90"
              >
                <Share2 className="w-5 h-5" />
                Post Outfit
              </button>
              <button className="py-3.5 px-4 rounded-2xl bg-card text-foreground font-medium flex items-center justify-center gap-2 transition-all hover:bg-secondary">
                <Save className="w-5 h-5" />
                Save
              </button>
            </div>
          )}
        </div>
        
        {/* Equipment Slots - Vertical Stack */}
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">
            Equipment Slots
          </h3>
          
          {slotOrder.map((slot) => {
            const equippedItem = equippedOutfit[slot]
            const slotItems = getItemsForSlot(slot)
            const hasItems = slotItems.length > 0
            
            return (
              <button
                key={slot}
                onClick={() => hasItems && setActiveSlot(slot)}
                disabled={!hasItems}
                className={cn(
                  'w-full rounded-2xl p-4 flex items-center gap-4 transition-all duration-200',
                  equippedItem 
                    ? 'bg-card border border-accent/20' 
                    : 'bg-secondary/40 hover:bg-secondary/60',
                  !hasItems && 'opacity-40 cursor-not-allowed'
                )}
              >
                {/* Item preview or empty slot */}
                <div className={cn(
                  'w-16 h-20 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden',
                  equippedItem ? 'bg-secondary' : 'bg-muted/30 border-2 border-dashed border-muted/50'
                )}>
                  {equippedItem ? (
                    <Image
                      src={equippedItem.image}
                      alt={equippedItem.name}
                      width={64}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Plus className="w-5 h-5 text-muted-foreground/50" />
                  )}
                </div>
                
                {/* Slot info */}
                <div className="flex-1 text-left">
                  <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5">
                    {slotLabels[slot]}
                  </p>
                  {equippedItem ? (
                    <>
                      <p className="font-medium text-foreground">{equippedItem.name}</p>
                      <p className="text-sm text-muted-foreground">{equippedItem.brand}</p>
                    </>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      {hasItems ? `${slotItems.length} items available` : 'No items in closet'}
                    </p>
                  )}
                </div>
                
                {/* Unequip button */}
                {equippedItem && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleUnequipSlot(slot)
                    }}
                    className="p-2.5 rounded-xl bg-secondary hover:bg-muted transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                )}
              </button>
            )
          })}
        </div>
      </main>
      
      {/* Slot Selector Bottom Sheet */}
      {activeSlot && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center"
          onClick={() => setActiveSlot(null)}
        >
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
          <div 
            className="relative w-full max-w-[430px] bg-card rounded-t-3xl p-6 pb-10 space-y-5 animate-in slide-in-from-bottom duration-300 max-h-[70vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 rounded-full bg-muted mx-auto" />
            
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl text-foreground">Select {slotLabels[activeSlot]}</h3>
              <button 
                onClick={() => setActiveSlot(null)}
                className="p-2 rounded-xl bg-secondary hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
            </div>
            
            {/* Scrollable item grid */}
            <div className="grid grid-cols-3 gap-3 overflow-y-auto max-h-[50vh] pb-4">
              {getItemsForSlot(activeSlot).map((item) => {
                const isEquipped = equippedOutfit[activeSlot]?.id === item.id
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleEquipItem(item)}
                    className={cn(
                      'relative aspect-[3/4] rounded-xl overflow-hidden transition-all',
                      isEquipped ? 'ring-2 ring-accent ring-offset-2 ring-offset-card' : 'hover:opacity-80'
                    )}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-xs font-medium text-foreground truncate">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{item.brand}</p>
                    </div>
                    {isEquipped && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                        <Check className="w-3 h-3 text-accent-foreground" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
