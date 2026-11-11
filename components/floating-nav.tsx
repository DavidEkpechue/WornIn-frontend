'use client'

import { Home, MessageCircle, Plus, Shirt, User } from 'lucide-react'
import type { NavItem } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FloatingNavProps {
  activeTab: NavItem
  onTabChange: (tab: NavItem) => void
}

const navItems: { id: NavItem; icon: typeof Home; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'closet', icon: Shirt, label: 'Closet' },
  { id: 'create', icon: Plus, label: 'Create' },
  { id: 'messages', icon: MessageCircle, label: 'Messages' },
  { id: 'profile', icon: User, label: 'Profile' }
]

export function FloatingNav({ activeTab, onTabChange }: FloatingNavProps) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-50">
      <div className="rounded-t-[30px] border-t border-white/8 bg-[rgba(18,14,13,0.84)] px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-18px_48px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
        <div className="grid grid-cols-5 items-end">
          {navItems.map((item) => {
            const isActive = activeTab === item.id
            const isCreate = item.id === 'create'

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'relative flex flex-col items-center justify-end text-center transition-all duration-300',
                  isCreate ? '-mt-6 gap-1' : 'gap-1.5'
                )}
                aria-label={isCreate ? 'Create outfit' : item.label}
              >
                <span
                  className={cn(
                    'flex items-center justify-center transition-all duration-300',
                    isCreate
                      ? 'h-16 w-16 rounded-full border border-accent/30 bg-accent text-accent-foreground shadow-[0_14px_30px_rgba(216,167,121,0.35)]'
                      : 'h-11 w-11 rounded-2xl',
                    isActive && !isCreate && 'bg-white/8 shadow-[0_10px_28px_rgba(0,0,0,0.18)]'
                  )}
                >
                  <item.icon
                    className={cn(
                      'transition-all duration-300',
                      isCreate ? 'h-6 w-6' : 'h-5 w-5',
                      isActive || isCreate ? 'text-foreground' : 'text-muted-foreground'
                    )}
                    strokeWidth={isCreate || isActive ? 2.3 : 2}
                  />
                </span>

                <span
                  className={cn(
                    'text-[10px] font-medium leading-none tracking-[0.14em] uppercase transition-colors',
                    isCreate ? 'text-accent' : isActive ? 'text-foreground/88' : 'text-muted-foreground/70'
                  )}
                >
                  {item.label}
                </span>

                {isActive && !isCreate && (
                  <span className="h-1 w-1 rounded-full bg-accent shadow-[0_0_12px_rgba(216,167,121,0.85)]" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
