import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { AnimatedBottomSheet } from './AnimatedBottomSheet'
import { colors, radius, spacing, typography } from '../theme'
import type { ClothingItem } from '../types'

interface FeedItemSheetProps {
  item?: ClothingItem | null
  visible: boolean
  isSaved: boolean
  onClose: () => void
  onSave: (item: ClothingItem) => void
}

export function FeedItemSheet({ item, visible, isSaved, onClose, onSave }: FeedItemSheetProps) {
  return (
    <AnimatedBottomSheet visible={visible} onClose={onClose}>
      <View style={styles.sheet}>
        <View style={styles.handle} />

        <Pressable onPress={onClose} style={styles.closeButton}>
          <Ionicons name="close" size={18} color={colors.text} />
        </Pressable>

        {item ? (
          <>
            <View style={styles.row}>
              <Image source={{ uri: item.imageUrl }} style={styles.image} />

              <View style={styles.meta}>
                <Text style={styles.label}>Closet Piece</Text>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.brand}>{item.brand}</Text>

                <View style={styles.category}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
              </View>
            </View>

            <Pressable
              onPress={() => onSave(item)}
              disabled={isSaved}
              style={({ pressed }) => [
                styles.saveButton,
                isSaved && styles.saveButtonDisabled,
                pressed && !isSaved && styles.savePressed,
              ]}
            >
              <Text style={[styles.saveText, isSaved && styles.saveTextDisabled]}>
                {isSaved ? 'Saved to Closet' : 'Save to Closet'}
              </Text>
            </Pressable>
          </>
        ) : null}
      </View>
    </AnimatedBottomSheet>
  )
}

const styles = StyleSheet.create({
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg + spacing.md,
    gap: spacing.lg,
  },
  handle: {
    width: 52,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.borderStrong,
    alignSelf: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  image: {
    width: 96,
    height: 128,
    borderRadius: radius.lg,
  },
  meta: {
    flex: 1,
    gap: spacing.xs,
  },
  label: {
    color: colors.textSoft,
    fontSize: typography.micro,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  title: {
    color: colors.text,
    fontSize: typography.section,
    fontWeight: '700',
  },
  brand: {
    color: colors.textMuted,
    fontSize: typography.caption,
  },
  category: {
    marginTop: spacing.xs,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
  },
  categoryText: {
    color: colors.text,
    fontSize: typography.micro,
    fontWeight: '600',
  },
  saveButton: {
    minHeight: 52,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: colors.surfaceMuted,
  },
  savePressed: {
    opacity: 0.94,
  },
  saveText: {
    color: colors.background,
    fontSize: typography.body,
    fontWeight: '700',
  },
  saveTextDisabled: {
    color: colors.textMuted,
  },
})
