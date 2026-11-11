import React from 'react'
import { DimensionValue, Image, ImageBackground, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { colors, radius, shadows } from '../theme'
import type { ClothingItem } from '../types'

interface OutfitHeroProps {
  imageUrl?: string
  items?: ClothingItem[]
  style?: StyleProp<ViewStyle>
}

const collageSlots = [
  { top: '10%', left: '34%', width: '32%', height: '22%' },
  { top: '27%', left: '24%', width: '52%', height: '30%' },
  { top: '56%', left: '26%', width: '48%', height: '24%' },
  { top: '76%', left: '27%', width: '46%', height: '14%' },
  { top: '44%', left: '64%', width: '22%', height: '18%' },
] satisfies Array<{
  top: DimensionValue
  left: DimensionValue
  width: DimensionValue
  height: DimensionValue
}>

export function OutfitHero({ imageUrl, items = [], style }: OutfitHeroProps) {
  if (imageUrl) {
    return (
      <ImageBackground source={{ uri: imageUrl }} style={[styles.container, style]} imageStyle={styles.image}>
        <LinearGradient colors={['rgba(0,0,0,0.04)', 'rgba(0,0,0,0.18)', 'rgba(0,0,0,0.82)']} style={styles.overlay} />
      </ImageBackground>
    )
  }

  return (
    <LinearGradient
      colors={['#221B17', '#141110', '#0C0A09']}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={[styles.container, style]}
    >
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      {items.map((item, index) => (
        <View key={item.id} style={[styles.collageSlot, collageSlots[index % collageSlots.length]]}>
          <Image source={{ uri: item.imageUrl }} style={styles.collageImage} resizeMode="cover" />
        </View>
      ))}
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  image: {
    borderRadius: radius.lg,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  glowOne: {
    position: 'absolute',
    top: 32,
    left: 48,
    right: 48,
    height: 140,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(217,169,120,0.16)',
    opacity: 0.7,
  },
  glowTwo: {
    position: 'absolute',
    bottom: 48,
    left: 72,
    right: 72,
    height: 120,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.06)',
    opacity: 0.5,
  },
  collageSlot: {
    position: 'absolute',
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceSoft,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  collageImage: {
    width: '100%',
    height: '100%',
  },
})
