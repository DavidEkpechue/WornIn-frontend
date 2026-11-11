import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { colors, radius, shadows, spacing, typography } from '../theme'
import type { ClothingItem } from '../types'

interface ItemCardProps {
  item: ClothingItem
  onPress?: () => void
  selected?: boolean
  showStatus?: boolean
}

const statusMap = {
  owned: { label: 'Owned', color: colors.text },
  'for-sale': { label: 'For Sale', color: colors.accentStrong },
  sold: { label: 'Sold', color: colors.textMuted },
}

export function ItemCard({ item, onPress, selected = false, showStatus = true }: ItemCardProps) {
  const status = statusMap[item.status]

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed, selected && styles.selected]}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />

        {showStatus && (
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={[styles.badgeText, { color: status.color }]}>{status.label}</Text>
            </View>

            {item.price ? (
              <View style={styles.priceBadge}>
                <Text style={styles.priceText}>${item.price}</Text>
              </View>
            ) : null}
          </View>
        )}

        {selected ? (
          <View style={styles.selectedBadge}>
            <Ionicons name="checkmark" size={16} color={colors.background} />
          </View>
        ) : null}
      </View>

      <View style={styles.meta}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.brand} numberOfLines={1}>
          {item.brand}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  selected: {
    borderColor: colors.accent,
  },
  imageWrap: {
    aspectRatio: 0.82,
    backgroundColor: colors.surfaceSoft,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeRow: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(18,14,13,0.72)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: {
    fontSize: typography.micro,
    fontWeight: '600',
  },
  priceBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(18,14,13,0.72)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  priceText: {
    color: colors.text,
    fontSize: typography.micro,
    fontWeight: '600',
  },
  selectedBadge: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.glow,
  },
  meta: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: 4,
  },
  name: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  brand: {
    color: colors.textMuted,
    fontSize: typography.micro,
  },
})
