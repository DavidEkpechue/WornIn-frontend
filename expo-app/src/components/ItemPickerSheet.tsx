import React from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { AnimatedBottomSheet } from './AnimatedBottomSheet'
import { ItemCard } from './ItemCard'
import { colors, radius, spacing, typography } from '../theme'
import type { ClothingItem } from '../types'

interface ItemPickerSheetProps {
  visible: boolean
  title: string
  items: ClothingItem[]
  selectedItemId?: string
  onClose: () => void
  onSelect: (item: ClothingItem) => void
}

export function ItemPickerSheet({
  visible,
  title,
  items,
  selectedItemId,
  onClose,
  onSelect,
}: ItemPickerSheetProps) {
  return (
    <AnimatedBottomSheet visible={visible} onClose={onClose}>
      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>

          <Pressable onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={18} color={colors.text} />
          </Pressable>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.cardWrap}>
              <ItemCard item={item} selected={selectedItemId === item.id} onPress={() => onSelect(item)} />
            </View>
          )}
        />
      </View>
    </AnimatedBottomSheet>
  )
}

const styles = StyleSheet.create({
  sheet: {
    maxHeight: '72%',
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  handle: {
    width: 52,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.borderStrong,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: typography.section,
    fontWeight: '700',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: spacing.lg + spacing.md,
  },
  column: {
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  cardWrap: {
    width: '48%',
  },
})
