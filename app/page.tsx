'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { OnboardingScreen } from '@/components/screens/onboarding-screen'
import { FeedScreen } from '@/components/screens/feed-screen'
import { ClosetScreen } from '@/components/screens/closet-screen'
import { BuilderScreen } from '@/components/screens/builder-screen'
import { MessagesScreen } from '@/components/screens/messages-screen'
import { ProfileScreen } from '@/components/screens/profile-screen'
import { FloatingNav } from '@/components/floating-nav'
import { closetItems as initialClosetItems, currentUser, feedOutfits } from '@/lib/data'
import { cn } from '@/lib/utils'
import type { ClothingItem, EquippedOutfit, NavItem, Outfit, SlotType } from '@/lib/types'

const slotOrder: SlotType[] = ['headwear', 'top', 'bottom', 'shoes', 'accessories']

const markerBySlot: Record<SlotType, { top: string; left: string }> = {
  headwear: { top: '17%', left: '54%' },
  top: { top: '38%', left: '52%' },
  bottom: { top: '60%', left: '50%' },
  shoes: { top: '78%', left: '51%' },
  accessories: { top: '50%', left: '70%' }
}

const initialUserOutfits = feedOutfits.filter((outfit) => outfit.user.id === currentUser.id)

const collectEquippedItems = (selection: EquippedOutfit) =>
  slotOrder.flatMap((slot) => (selection[slot] ? [selection[slot]] : []))

const buildFingerprint = (items: ClothingItem[]) =>
  items.map((item) => `${item.slot ?? 'item'}:${item.id}`).join('|')

const buildCaption = (items: ClothingItem[]) => {
  const captionBank = [
    'Quiet tailoring with a softer finish',
    'Built for late light and clean lines',
    'An easy silhouette with a sharper edge',
    'Texture first, noise removed'
  ]

  const seed = items.reduce((sum, item) => sum + item.id.length + item.name.length, 0)
  return captionBank[seed % captionBank.length]
}

const buildTags = (items: ClothingItem[]) => {
  const slotTag = items[0]?.slot ? items[0].slot[0].toUpperCase() + items[0].slot.slice(1) : 'Curated'
  return [...new Set([currentUser.styleIdentity[0], currentUser.styleIdentity[1], slotTag])].slice(0, 3)
}

const buildMarkers = (items: ClothingItem[]) =>
  items.map((item) => {
    const slot = item.slot ?? 'accessories'

    return {
      itemId: item.id,
      top: markerBySlot[slot].top,
      left: markerBySlot[slot].left
    }
  })

const createPersonalOutfit = (items: ClothingItem[], posted: boolean): Outfit => ({
  id: `outfit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  user: currentUser,
  caption: buildCaption(items),
  tags: buildTags(items),
  items,
  likes: posted ? 0 : 12,
  comments: 0,
  saved: false,
  markers: buildMarkers(items),
  posted
})

export default function WornInApp() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [activeTab, setActiveTab] = useState<NavItem>('home')
  const [closetInventory, setClosetInventory] = useState<ClothingItem[]>(initialClosetItems)
  const [feed, setFeed] = useState<Outfit[]>(feedOutfits)
  const [userOutfits, setUserOutfits] = useState<Outfit[]>(initialUserOutfits)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const closetItemIds = useMemo(() => closetInventory.map((item) => item.id), [closetInventory])

  useEffect(() => {
    if (showOnboarding) return

    const container = scrollContainerRef.current
    if (!container) return

    container.scrollTo({ top: 0, behavior: 'auto' })
  }, [activeTab, showOnboarding])

  const handleSaveItem = (item: ClothingItem) => {
    setClosetInventory((previous) => {
      if (previous.some((existing) => existing.id === item.id)) {
        return previous
      }

      return [{ ...item, status: 'owned' }, ...previous]
    })
  }

  const upsertOutfit = (selection: EquippedOutfit, posted: boolean) => {
    const items = collectEquippedItems(selection)

    if (items.length === 0) {
      return null
    }

    const fingerprint = buildFingerprint(items)
    const existing = userOutfits.find((outfit) => buildFingerprint(outfit.items) === fingerprint)
    const nextOutfit = existing
      ? { ...existing, items, markers: buildMarkers(items), posted: existing.posted || posted }
      : createPersonalOutfit(items, posted)

    setUserOutfits((previous) => [nextOutfit, ...previous.filter((outfit) => outfit.id !== nextOutfit.id)])

    if (posted) {
      setFeed((previous) => [nextOutfit, ...previous.filter((outfit) => outfit.id !== nextOutfit.id)])
      setActiveTab('home')
    }

    return nextOutfit
  }

  if (showOnboarding) {
    return (
      <div className="mobile-frame">
        <OnboardingScreen onComplete={() => setShowOnboarding(false)} />
      </div>
    )
  }

  return (
    <div className="mobile-frame">
      <div
        ref={scrollContainerRef}
        className={cn(
          'relative h-dvh overflow-y-auto overscroll-y-contain pb-32 scrollbar-hide',
          activeTab === 'home' && 'snap-y snap-proximity'
        )}
      >
        {activeTab === 'home' && (
          <FeedScreen outfits={feed} closetItemIds={closetItemIds} onSaveItem={handleSaveItem} />
        )}

        {activeTab === 'closet' && (
          <ClosetScreen items={closetInventory} outfits={userOutfits} />
        )}

        {activeTab === 'create' && (
          <BuilderScreen
            closetItems={closetInventory}
            onSaveOutfit={(selection) => upsertOutfit(selection, false)}
            onPostOutfit={(selection) => upsertOutfit(selection, true)}
          />
        )}

        {activeTab === 'messages' && <MessagesScreen />}

        {activeTab === 'profile' && (
          <ProfileScreen
            closetItems={closetInventory}
            outfits={userOutfits}
            onNavigateToCloset={() => setActiveTab('closet')}
          />
        )}
      </div>

      <FloatingNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
