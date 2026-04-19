'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Settings, Share2, Grid3X3, Bookmark, ShoppingBag, Play } from 'lucide-react'
import { currentUser, feedOutfits, closetItems } from '@/lib/data'
import type { ClothingItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ProfileScreenProps {
  savedItems?: ClothingItem[]
  onNavigateToCloset?: () => void
}

type ProfileTab = 'outfits' | 'saved' | 'closet'

const profileTabs: { id: ProfileTab; icon: typeof Grid3X3; label: string }[] = [
  { id: 'outfits', icon: Grid3X3, label: 'Outfits' },
  { id: 'saved', icon: Bookmark, label: 'Saved' },
  { id: 'closet', icon: ShoppingBag, label: 'Closet' }
]

export function ProfileScreen({ savedItems = [], onNavigateToCloset }: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('outfits')
  
  const userOutfits = feedOutfits.filter(o => o.user.id === currentUser.id)
  const savedOutfits = feedOutfits.filter(o => o.saved)
  const allClosetItems = [...closetItems, ...savedItems]
  const featuredOutfit = userOutfits[0]
  
  return (
    <div className="min-h-dvh bg-background">
      {/* Header - minimal blur, clean surface */}
      <header className="sticky top-0 z-40 px-5 pt-4 pb-3 safe-top bg-background">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-xl tracking-tight text-foreground">{currentUser.username}</h1>
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-xl bg-secondary transition-colors hover:bg-secondary/80">
              <Share2 className="text-foreground" size={20} />
            </button>
            <button className="p-2.5 rounded-xl bg-secondary transition-colors hover:bg-secondary/80 group">
              <Settings className="w-5 h-5 text-foreground group-hover:rotate-45 transition-transform" size={20} />
            </button>
          </div>
        </div>
      </header>
      
      <main className="px-5 pb-32">
        {/* Featured Outfit - large at top */}
        {featuredOutfit && (
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 group">
            <Image
              src={featuredOutfit.image}
              alt={featuredOutfit.caption}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
            
            {/* Featured badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-accent/90 text-accent-foreground backdrop-blur-sm">
                Featured Look
              </span>
            </div>
            
            {/* Play/view indicator */}
            <div className="absolute top-4 right-4">
              <div className="w-10 h-10 rounded-full bg-foreground/20 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-4 h-4 text-foreground fill-foreground" />
              </div>
            </div>
            
            {/* Caption overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-lg font-medium text-foreground mb-1 text-balance">
                {featuredOutfit.caption}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{featuredOutfit.likes} likes</span>
                <span>{featuredOutfit.items.length} items</span>
              </div>
            </div>
          </div>
        )}
        
        {/* Profile header */}
        <div className="flex items-start gap-5 py-2">
          {/* Avatar */}
          <div className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-accent/30 flex-shrink-0">
            <Image
              src={currentUser.avatar}
              alt={currentUser.name}
              fill
              className="object-cover"
            />
          </div>
          
          {/* Stats */}
          <div className="flex-1">
            <h2 className="font-serif text-xl text-foreground mb-1">{currentUser.name}</h2>
            <div className="flex gap-6 mt-3">
              <div className="text-center">
                <p className="font-semibold text-foreground">{userOutfits.length}</p>
                <p className="text-xs text-muted-foreground">Outfits</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground">{currentUser.followers.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground">{currentUser.following}</p>
                <p className="text-xs text-muted-foreground">Following</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bio */}
        <p className="text-muted-foreground text-sm leading-relaxed mt-3 mb-4">
          {currentUser.bio}
        </p>
        
        {/* Style identity tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {currentUser.styleIdentity.map((style) => (
            <span 
              key={style}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-accent/15 text-accent"
            >
              {style}
            </span>
          ))}
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-3 mb-6">
          <button className="flex-1 py-2.5 px-4 rounded-2xl bg-primary text-primary-foreground font-medium transition-all hover:opacity-90">
            Edit Profile
          </button>
          <button className="flex-1 py-2.5 px-4 rounded-2xl bg-secondary text-foreground font-medium transition-all hover:bg-secondary/80">
            Share Profile
          </button>
        </div>
        
        {/* Closet preview section - clean, no blur */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-foreground">My Closet</h3>
            <button 
              onClick={onNavigateToCloset}
              className="text-sm text-accent font-medium"
            >
              View all →
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-5 px-5 py-1">
            {allClosetItems.slice(0, 6).map((item) => (
              <div 
                key={item.id}
                className="relative w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-secondary"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
            {allClosetItems.length > 6 && (
              <button 
                onClick={onNavigateToCloset}
                className="w-20 h-24 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 hover:bg-secondary/80 transition-colors"
              >
                <span className="text-sm font-medium text-muted-foreground">
                  +{allClosetItems.length - 6}
                </span>
              </button>
            )}
          </div>
        </div>
        
        {/* Content tabs - clean borders */}
        <div className="border-b border-border mb-4">
          <div className="flex">
            {profileTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-1 py-3 flex items-center justify-center gap-2 border-b-2 transition-all',
                  activeTab === tab.id
                    ? 'border-foreground text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="text-sm font-medium sr-only sm:not-sr-only">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Tab content */}
        {activeTab === 'outfits' && (
          <div className="grid grid-cols-3 gap-1">
            {userOutfits.length > 0 ? (
              userOutfits.map((outfit) => (
                <div key={outfit.id} className="relative aspect-[3/4] rounded-lg overflow-hidden">
                  <Image
                    src={outfit.image}
                    alt={outfit.caption}
                    fill
                    className="object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-3 py-12 text-center">
                <p className="text-muted-foreground">No outfits posted yet</p>
              </div>
            )}
            {/* Add outfit placeholder card */}
            <button className="aspect-[3/4] rounded-lg bg-secondary flex flex-col items-center justify-center gap-2 transition-colors hover:bg-secondary/80">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <span className="text-2xl text-muted-foreground">+</span>
              </div>
              <span className="text-xs text-muted-foreground">Add outfit</span>
            </button>
          </div>
        )}
        
        {activeTab === 'saved' && (
          <div className="grid grid-cols-3 gap-1">
            {savedOutfits.length > 0 ? (
              savedOutfits.map((outfit) => (
                <div key={outfit.id} className="relative aspect-[3/4] rounded-lg overflow-hidden">
                  <Image
                    src={outfit.image}
                    alt={outfit.caption}
                    fill
                    className="object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-3 py-12 text-center">
                <p className="text-muted-foreground">No saved outfits</p>
                <p className="text-sm text-muted-foreground/60 mt-1">Save outfits from the feed</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'closet' && (
          <div className="grid grid-cols-3 gap-1">
            {allClosetItems.map((item) => (
              <div key={item.id} className="relative aspect-[3/4] rounded-lg overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-background/80 to-transparent">
                  <p className="text-xs text-foreground truncate">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
