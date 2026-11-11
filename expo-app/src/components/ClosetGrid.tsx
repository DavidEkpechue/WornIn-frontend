import React from 'react'
import { StyleSheet, View } from 'react-native'
import { ItemCard } from './ItemCard'
import { spacing } from '../theme'
import type { ClothingItem } from '../types'

interface ClosetGridProps {
  items: ClothingItem[]
  columns?: 2 | 3
  onItemPress?: (item: ClothingItem) => void
}

export function ClosetGrid({ items, columns = 2, onItemPress }: ClosetGridProps) {
  const itemWidth = columns === 2 ? '48%' : '31%'

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.id} style={{ width: itemWidth }}>
          <ItemCard item={item} onPress={() => onItemPress?.(item)} />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
})
