import React, { useEffect, useRef } from 'react'
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { colors, radius, shadows, spacing, typography } from '../theme'
import type { ClothingItem } from '../types'

interface EquipSlotProps {
  label: string
  item?: ClothingItem
  availableCount: number
  onPress: () => void
  highlighted?: boolean
}

export function EquipSlot({ label, item, availableCount, onPress, highlighted = false }: EquipSlotProps) {
  const emphasis = useRef(new Animated.Value(highlighted ? 1 : 0)).current
  const contentScale = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.spring(emphasis, {
      toValue: highlighted ? 1 : 0,
      damping: 14,
      stiffness: 180,
      mass: 0.8,
      useNativeDriver: true,
    }).start()
  }, [emphasis, highlighted])

  useEffect(() => {
    contentScale.setValue(0.97)
    Animated.spring(contentScale, {
      toValue: 1,
      damping: 10,
      stiffness: 200,
      mass: 0.7,
      useNativeDriver: true,
    }).start()
  }, [contentScale, item?.id])

  const lift = emphasis.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -4],
  })

  const scale = emphasis.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.01],
  })

  return (
    <Animated.View
      style={[
        {
          transform: [{ translateY: lift }, { scale }],
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.slot,
          highlighted && styles.slotHighlighted,
          pressed && styles.pressed,
        ]}
      >
        <Animated.View style={[styles.preview, { transform: [{ scale: contentScale }] }]}>
          {item ? (
            <Image source={{ uri: item.imageUrl }} style={styles.previewImage} resizeMode="cover" />
          ) : (
            <View style={styles.emptyPreview}>
              <Ionicons name="add" size={24} color={colors.textSoft} />
            </View>
          )}
        </Animated.View>

        <View style={styles.content}>
          <Text style={styles.label}>{label}</Text>
          {item ? (
            <>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.helper}>{item.brand}</Text>
            </>
          ) : (
            <>
              <Text style={styles.itemName}>{availableCount > 0 ? 'Tap to select' : 'No saved item yet'}</Text>
              <Text style={styles.helper}>
                {availableCount > 0 ? `${availableCount} options ready in this slot` : 'Save pieces from the feed to fill this slot'}
              </Text>
            </>
          )}
        </View>

        <Ionicons name="chevron-forward" size={18} color={highlighted ? colors.accentStrong : colors.textMuted} />
      </Pressable>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  slot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  slotHighlighted: {
    borderColor: 'rgba(217,169,120,0.34)',
    backgroundColor: 'rgba(217,169,120,0.08)',
  },
  pressed: {
    opacity: 0.94,
  },
  preview: {
    width: 64,
    height: 84,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceSoft,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  emptyPreview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.borderStrong,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  label: {
    color: colors.textSoft,
    fontSize: typography.micro,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  itemName: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '600',
  },
  helper: {
    color: colors.textMuted,
    fontSize: typography.caption,
    lineHeight: 18,
  },
})
