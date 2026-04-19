'use client'

import { useState, useCallback } from 'react'
import { OnboardingScreen } from '@/components/screens/onboarding-screen'
import { FeedScreen } from '@/components/screens/feed-screen'
import { ClosetScreen } from '@/components/screens/closet-screen'
import { BuilderScreen } from '@/components/screens/builder-screen'
import { MessagesScreen } from '@/components/screens/messages-screen'
import { ProfileScreen } from '@/components/screens/profile-screen'
import { FloatingNav } from '@/components/floating-nav'
import type { NavItem, ClothingItem, EquippedOutfit } from '@/lib/types'

export default function WornInApp() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [activeTab, setActiveTab] = useState<NavItem>('home')
  const [savedItems, setSavedItems] = useState<ClothingItem[]>([])
  
  const handleOnboardingComplete = useCallback(() => {
    setShowOnboarding(false)
  }, [])
  
  const handleSaveItem = useCallback((item: ClothingItem) => {
    setSavedItems(prev => {
      if (prev.some(i => i.id === item.id)) return prev
      return [...prev, { ...item, id: `saved-${item.id}` }]
    })
  }, [])
  
  const handleTabChange = useCallback((tab: NavItem) => {
    setActiveTab(tab)
  }, [])
  
  const handleNavigateToCloset = useCallback(() => {
    setActiveTab('closet')
  }, [])

  const handleNavigateToBuilder = useCallback(() => {
    setActiveTab('create')
  }, [])

  const handlePostOutfit = useCallback((_outfit: EquippedOutfit) => {
    setActiveTab('home')
  }, [])
  
  // Show onboarding first
  if (showOnboarding) {
    return (
      <div className="mobile-frame">
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </div>
    )
  }
  
  return (
    <div className="mobile-frame">
      {/* Screen content based on active tab */}
      <div className="relative">
        {activeTab === 'home' && (
          <FeedScreen onSaveItem={handleSaveItem} />
        )}
        
        {activeTab === 'closet' && (
          <ClosetScreen
            savedItems={savedItems}
            onAddItem={handleNavigateToBuilder}
          />
        )}

        {activeTab === 'create' && (
          <BuilderScreen
            savedItems={savedItems}
            onPostOutfit={handlePostOutfit}
          />
        )}

        {activeTab === 'messages' && (
          <MessagesScreen />
        )}
        
        {activeTab === 'profile' && (
          <ProfileScreen 
            savedItems={savedItems} 
            onNavigateToCloset={handleNavigateToCloset}
          />
        )}
      </div>
      
      {/* Floating navigation - persistent across all screens */}
      <FloatingNav 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
      />
    </div>
  )
}
