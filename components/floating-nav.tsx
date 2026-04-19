'use client'

import { Home, Shirt, Plus, MessageCircle, User } from 'lucide-react'
import type { NavItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FloatingNavProps {
  activeTab: NavItem
  onTabChange: (tab: NavItem) => void
  visible?: boolean
}

const navItems: { id: NavItem; icon: typeof Home; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'closet', icon: Shirt, label: 'Closet' },
  { id: 'create', icon: Plus, label: 'Create' },
  { id: 'messages', icon: MessageCircle, label: 'Messages' },
  { id: 'profile', icon: User, label: 'Profile' }
]

export function FloatingNav({ activeTab, onTabChange, visible = true }: FloatingNavProps) {
  return (
    <nav className={cn(
      'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[380px] transition-all duration-300',
      visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
    )}>
      <div className="bg-card/80 backdrop-blur-xl rounded-[28px] px-3 py-3 flex items-center justify-around shadow-lg shadow-background/30 border border-border/50">
        {navItems.map((item) => {
          const isActive = activeTab === item.id
          const isCreate = item.id === 'create'
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'relative flex flex-col items-center justify-center transition-all duration-300',
                isCreate 
                  ? 'w-14 h-14 -mt-5 rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30'
                  : 'w-12 h-12 rounded-2xl',
                isActive && !isCreate && 'bg-secondary/80'
              )}
              aria-label={item.label}
            >
              <item.icon 
                className={cn(
                  'transition-all duration-300',
                  isCreate ? 'w-6 h-6' : 'w-5 h-5',
                  isActive || isCreate ? 'text-foreground' : 'text-muted-foreground'
                )} 
                strokeWidth={isActive || isCreate ? 2.5 : 2}
              />
              {isCreate && (
                <span className="absolute -bottom-5 text-[10px] font-medium text-accent whitespace-nowrap">
                  Create
                </span>
              )}
              {isActive && !isCreate && (
                <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-accent" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
