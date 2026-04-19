'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

interface OnboardingScreenProps {
  onComplete: () => void
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  return (
    <div className="relative h-dvh w-full overflow-hidden">
      {/* Full-bleed background image */}
      <Image
        src="/onboarding-hero.jpg"
        alt="Fashion editorial"
        fill
        className="object-cover object-center"
        priority
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end safe-bottom px-6 pb-12">
        {/* Logo */}
        <div className="absolute top-8 left-6 safe-top">
          <span className="font-serif text-2xl tracking-wider text-foreground/90">wornin</span>
        </div>
        
        {/* Editorial headline */}
        <div className="space-y-6 mb-10">
          <h1 className="font-serif text-5xl leading-[1.1] tracking-tight text-balance">
            Your Style,
            <br />
            <span className="text-accent">Curated</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-[280px]">
            Build your digital wardrobe. Discover inspiration. Connect through fashion.
          </p>
        </div>
        
        {/* CTA Button */}
        <button
          onClick={onComplete}
          className="glass group w-full py-4 px-6 rounded-2xl flex items-center justify-between transition-all duration-300 hover:bg-primary/10"
        >
          <span className="text-lg font-medium text-foreground">Get Started</span>
          <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="w-5 h-5 text-primary-foreground" />
          </span>
        </button>
        
        {/* Secondary action */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{' '}
          <button className="text-accent underline underline-offset-2">Sign in</button>
        </p>
      </div>
    </div>
  )
}
