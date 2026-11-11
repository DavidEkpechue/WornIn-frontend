'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MoreHorizontal, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  user: {
    name: string
    username: string
    avatar: string
  }
  lastMessage: string
  time: string
  unread: boolean
}

const mockMessages: Message[] = [
  {
    id: '1',
    user: {
      name: 'Sofia Laurent',
      username: 'sofialaurent',
      avatar: '/avatar-3.jpg'
    },
    lastMessage: 'Love that jacket! Where did you get it?',
    time: '2m',
    unread: true
  },
  {
    id: '2',
    user: {
      name: 'Kai Williams',
      username: 'kaiwears',
      avatar: '/avatar-2.jpg'
    },
    lastMessage: 'Thanks for the outfit inspo!',
    time: '1h',
    unread: true
  },
  {
    id: '3',
    user: {
      name: 'James Noir',
      username: 'jamesnoir',
      avatar: '/avatar-4.jpg'
    },
    lastMessage: 'That would look great with the pants I posted',
    time: '3h',
    unread: false
  }
]

export function MessagesScreen() {
  const [activeChat, setActiveChat] = useState<string | null>(null)

  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-30 px-5 pb-4 pt-4 safe-top">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(12,10,9,0.96),rgba(12,10,9,0.88)_72%,transparent)]" />

        <div className="relative space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Conversation</p>
              <h1 className="font-serif text-[2rem] tracking-tight text-foreground">Messages</h1>
            </div>

            <button className="rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search messages"
              className="w-full rounded-[22px] border border-white/8 bg-white/5 py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
        </div>
      </header>

      <main className="space-y-2 px-4 pb-6">
        {mockMessages.map((message) => (
          <button
            key={message.id}
            onClick={() => setActiveChat(message.id)}
            className={cn(
              'flex w-full items-center gap-4 rounded-[26px] border px-4 py-4 text-left transition-all',
              activeChat === message.id
                ? 'border-white/10 bg-white/[0.06] shadow-[0_12px_32px_rgba(0,0,0,0.16)]'
                : 'border-transparent bg-card hover:border-white/8 hover:bg-white/[0.03]'
            )}
          >
            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full">
              <Image
                src={message.user.avatar}
                alt={message.user.name}
                fill
                className="object-cover"
                sizes="56px"
              />
              {message.unread && (
                <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background bg-accent shadow-[0_0_14px_rgba(216,167,121,0.85)]" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center justify-between gap-3">
                <p className={cn('truncate font-medium', message.unread ? 'text-foreground' : 'text-foreground/82')}>
                  {message.user.name}
                </p>
                <span className="text-xs text-muted-foreground">{message.time}</span>
              </div>
              <p className={cn('truncate text-sm', message.unread ? 'text-foreground/86' : 'text-muted-foreground')}>
                {message.lastMessage}
              </p>
            </div>
          </button>
        ))}
      </main>
    </div>
  )
}
