'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Search, MoreHorizontal } from 'lucide-react'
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
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 px-5 pt-4 pb-3 safe-top bg-background">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-serif text-2xl tracking-tight text-foreground">Messages</h1>
          <button className="p-2.5 rounded-xl bg-secondary transition-colors hover:bg-secondary/80">
            <MoreHorizontal className="w-5 h-5 text-foreground" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search messages"
            className="w-full bg-secondary rounded-2xl py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>
      </header>
      
      <main className="px-5 pb-32">
        {/* Message list */}
        <div className="space-y-1">
          {mockMessages.map((message) => (
            <button
              key={message.id}
              onClick={() => setActiveChat(message.id)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-2xl transition-all',
                activeChat === message.id ? 'bg-secondary' : 'hover:bg-secondary/50'
              )}
            >
              {/* Avatar */}
              <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={message.user.avatar}
                  alt={message.user.name}
                  fill
                  className="object-cover"
                />
                {message.unread && (
                  <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-accent border-2 border-background" />
                )}
              </div>
              
              {/* Message preview */}
              <div className="flex-1 text-left min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className={cn(
                    'font-medium truncate',
                    message.unread ? 'text-foreground' : 'text-muted-foreground'
                  )}>
                    {message.user.name}
                  </p>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {message.time}
                  </span>
                </div>
                <p className={cn(
                  'text-sm truncate',
                  message.unread ? 'text-foreground' : 'text-muted-foreground'
                )}>
                  {message.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
        
        {/* Empty state hint */}
        {mockMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium mb-1">No messages yet</p>
            <p className="text-sm text-muted-foreground text-center">
              Connect with others to start chatting about style
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
