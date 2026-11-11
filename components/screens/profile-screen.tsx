'use client'

import Image from 'next/image'
import { Settings, Share2 } from 'lucide-react'
import { OutfitVisual } from '@/components/outfit-visual'
import { currentUser } from '@/lib/data'
import type { ClothingItem, Outfit } from '@/lib/types'

interface ProfileScreenProps {
  closetItems: ClothingItem[]
  outfits: Outfit[]
  onNavigateToCloset?: () => void
}

export function ProfileScreen({ closetItems, outfits, onNavigateToCloset }: ProfileScreenProps) {
  const featuredOutfit = outfits[0]

  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-30 px-5 pb-4 pt-4 safe-top">
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(12,10,9,0.96),rgba(12,10,9,0.88)_72%,transparent)]" />

        <div className="relative flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Identity</p>
            <h1 className="font-serif text-[2rem] tracking-tight text-foreground">{currentUser.username}</h1>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button className="rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <Share2 className="h-5 w-5" />
            </button>
            <button className="rounded-2xl border border-white/8 bg-white/5 p-2.5 text-foreground/90 backdrop-blur-xl transition-colors hover:bg-white/8">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="space-y-6 px-4 pb-6">
        {featuredOutfit && (
          <section className="overflow-hidden rounded-[30px] border border-white/6 bg-card shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
            <div className="relative aspect-[0.82] overflow-hidden">
              <OutfitVisual outfit={featuredOutfit} className="absolute inset-0" priority />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_36%,rgba(0,0,0,0.78)_100%)]" />

              <div className="absolute left-5 right-5 top-5 flex items-start justify-between">
                <span className="rounded-full border border-accent/30 bg-accent/14 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-accent backdrop-blur-xl">
                  Featured Outfit
                </span>

                <span className="rounded-full border border-white/8 bg-black/18 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground/74 backdrop-blur-xl">
                  {featuredOutfit.posted ? 'Posted' : 'Saved Draft'}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 space-y-2 px-5 pb-5 pt-16">
                <p className="max-w-[17rem] text-[1.45rem] font-medium leading-tight text-foreground">
                  {featuredOutfit.caption}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{featuredOutfit.items.length} pieces</span>
                  <span>{featuredOutfit.likes} likes</span>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="rounded-[30px] border border-white/6 bg-card px-5 py-5 shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-1 ring-accent/30">
              <Image
                src={currentUser.avatar}
                alt={currentUser.name}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl text-foreground">{currentUser.name}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{currentUser.bio}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {currentUser.styleIdentity.map((style) => (
                  <span
                    key={style}
                    className="rounded-full border border-accent/20 bg-accent/12 px-3 py-1 text-xs font-medium text-accent"
                  >
                    {style}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 rounded-[24px] border border-white/6 bg-white/[0.03] px-4 py-4">
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">{outfits.length}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Outfits</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">{currentUser.followers.toLocaleString()}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground">{currentUser.following}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Following</p>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button className="flex-1 rounded-[20px] bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-92">
              Edit Profile
            </button>
            <button className="flex-1 rounded-[20px] bg-white/7 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/10">
              Share Profile
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Closet Preview</p>
              <h3 className="mt-1 text-lg font-medium text-foreground">Saved from the feed, ready in the builder</h3>
            </div>

            <button
              onClick={onNavigateToCloset}
              className="rounded-full border border-white/8 bg-white/5 px-3 py-1.5 text-xs font-medium text-foreground/82 backdrop-blur-xl transition-colors hover:bg-white/8"
            >
              View All
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
            {closetItems.map((item) => (
              <button
                key={item.id}
                onClick={onNavigateToCloset}
                className="w-28 flex-shrink-0 overflow-hidden rounded-[24px] border border-white/6 bg-card text-left shadow-[0_14px_32px_rgba(0,0,0,0.16)]"
              >
                <div className="relative aspect-[0.86] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.56)_100%)]" />
                </div>
                <div className="space-y-1 px-3 pb-4 pt-3">
                  <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.brand}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="px-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Outfit Grid</p>
            <h3 className="mt-1 text-lg font-medium text-foreground">Looks created from your loop</h3>
          </div>

          {outfits.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {outfits.map((outfit) => (
                <article
                  key={outfit.id}
                  className="overflow-hidden rounded-[28px] border border-white/6 bg-card shadow-[0_16px_38px_rgba(0,0,0,0.22)]"
                >
                  <div className="relative aspect-[0.8] overflow-hidden">
                    <OutfitVisual outfit={outfit} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_44%,rgba(0,0,0,0.72)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 space-y-1 px-4 pb-4">
                      <p className="text-sm font-medium leading-snug text-foreground">{outfit.caption}</p>
                      <p className="text-xs text-muted-foreground">
                        {outfit.posted ? 'Live on feed' : 'Saved draft'}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] px-6 py-12 text-center">
              <p className="text-lg font-medium text-foreground">Your profile is waiting on its first look</p>
              <p className="mt-2 text-sm text-muted-foreground">Create an outfit and it will show up here instantly.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
