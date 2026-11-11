import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { EquipSlot } from '../components/EquipSlot'
import { ItemPickerSheet } from '../components/ItemPickerSheet'
import { OutfitHero } from '../components/OutfitHero'
import { selectionToItems, slotLabels } from '../data/mockData'
import { useAutoHideNavOnScroll } from '../hooks/useAutoHideNavOnScroll'
import { colors, radius, shadows, spacing, typography } from '../theme'
import type { BuilderSelection, ClothingItem, Outfit, SlotType } from '../types'

interface OutfitBuilderScreenProps {
  items: ClothingItem[]
  onSaveOutfit: (selection: BuilderSelection) => Outfit | null
  onPostOutfit: (selection: BuilderSelection) => Outfit | null
}

const slotOrder: SlotType[] = ['headwear', 'top', 'bottom', 'shoes', 'accessories']

export function OutfitBuilderScreen({ items, onSaveOutfit, onPostOutfit }: OutfitBuilderScreenProps) {
  const [selection, setSelection] = useState<BuilderSelection>({})
  const [activeSlot, setActiveSlot] = useState<SlotType | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)
  const scrollHandlers = useAutoHideNavOnScroll()
  const previewOpacity = useRef(new Animated.Value(1)).current
  const previewTranslateY = useRef(new Animated.Value(0)).current
  const feedbackOpacity = useRef(new Animated.Value(0)).current

  const selectedItems = useMemo(() => selectionToItems(selection), [selection])
  const selectionSignature = selectedItems.map((item) => item.id).join('|')

  const itemsBySlot = useMemo(
    () =>
      slotOrder.reduce<Record<SlotType, ClothingItem[]>>(
        (groups, slot) => ({
          ...groups,
          [slot]: items.filter((item) => item.slot === slot),
        }),
        {
          headwear: [],
          top: [],
          bottom: [],
          shoes: [],
          accessories: [],
        },
      ),
    [items],
  )

  const handleSelectItem = (item: ClothingItem) => {
    setSelection((previous) => ({
      ...previous,
      [item.slot]: item,
    }))
    setActiveSlot(null)
    setFeedback(null)
  }

  useEffect(() => {
    previewOpacity.setValue(0.76)
    previewTranslateY.setValue(8)

    Animated.parallel([
      Animated.timing(previewOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(previewTranslateY, {
        toValue: 0,
        damping: 14,
        stiffness: 180,
        mass: 0.8,
        useNativeDriver: true,
      }),
    ]).start()
  }, [previewOpacity, previewTranslateY, selectionSignature])

  useEffect(() => {
    if (!feedback) {
      feedbackOpacity.setValue(0)
      return
    }

    feedbackOpacity.setValue(0)
    Animated.timing(feedbackOpacity, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start()
  }, [feedback, feedbackOpacity])

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandlers.onScroll}
        scrollEventThrottle={scrollHandlers.scrollEventThrottle}
      >
        <View style={styles.header}>
          <Text style={styles.kicker}>Creation</Text>
          <Text style={styles.title}>Create Outfit</Text>
        </View>

        <View style={styles.previewCard}>
          <Animated.View
            style={{
              opacity: previewOpacity,
              transform: [{ translateY: previewTranslateY }],
            }}
          >
            <OutfitHero items={selectedItems} style={styles.previewHero} />
          </Animated.View>

          <View style={styles.previewContent}>
            <Text style={styles.previewLabel}>Live Preview</Text>
            <Text style={styles.previewTitle}>
              {selectedItems.length > 0 ? 'The outfit updates as you build it' : 'Select saved pieces to start the look'}
            </Text>
            <Text style={styles.previewHelper}>Builder choices stay local until you save or post them.</Text>

            <View style={styles.actionRow}>
              <Pressable
                onPress={() => {
                  const result = onSaveOutfit(selection)
                  setFeedback(result ? 'Outfit saved to your library.' : 'Select at least one item before saving.')
                }}
                style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.secondaryButtonText}>Save Outfit</Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  const result = onPostOutfit(selection)
                  setFeedback(result ? 'Outfit posted to the feed.' : 'Select at least one item before posting.')
                }}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.primaryButtonText}>Post Outfit</Text>
              </Pressable>
            </View>

            <Pressable
              onPress={() => {
                setSelection({})
                setFeedback('Builder cleared.')
              }}
              style={({ pressed }) => [styles.clearButton, pressed && styles.buttonPressed]}
            >
              <Text style={styles.clearButtonText}>Clear Outfit</Text>
            </Pressable>
          </View>
        </View>

        {feedback ? (
          <Animated.View style={[styles.feedback, { opacity: feedbackOpacity }]}>
            <Text style={styles.feedbackText}>{feedback}</Text>
          </Animated.View>
        ) : null}

        <View style={styles.slotSection}>
          <Text style={styles.sectionLabel}>Equipment Slots</Text>

          <View style={styles.slotList}>
            {slotOrder.map((slot) => (
              <EquipSlot
                key={slot}
                label={slotLabels[slot]}
                item={selection[slot]}
                availableCount={itemsBySlot[slot].length}
                onPress={() => setActiveSlot(slot)}
                highlighted={activeSlot === slot}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <ItemPickerSheet
        visible={Boolean(activeSlot)}
        title={activeSlot ? `Select ${slotLabels[activeSlot]}` : 'Select Item'}
        items={activeSlot ? itemsBySlot[activeSlot] : []}
        selectedItemId={activeSlot ? selection[activeSlot]?.id : undefined}
        onClose={() => setActiveSlot(null)}
        onSelect={handleSelectItem}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: 180,
    gap: spacing.md,
  },
  header: {
    gap: spacing.xs,
  },
  kicker: {
    color: colors.textSoft,
    fontSize: typography.micro,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '700',
  },
  previewCard: {
    overflow: 'hidden',
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  previewHero: {
    minHeight: 360,
  },
  previewContent: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  previewLabel: {
    color: colors.accentStrong,
    fontSize: typography.micro,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  previewTitle: {
    color: colors.text,
    fontSize: typography.section,
    fontWeight: '700',
    lineHeight: 28,
  },
  previewHelper: {
    color: colors.textMuted,
    fontSize: typography.caption,
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  primaryButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButton: {
    minHeight: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.background,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  clearButtonText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.94,
  },
  feedback: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  feedbackText: {
    color: colors.text,
    fontSize: typography.caption,
  },
  slotSection: {
    gap: spacing.sm,
  },
  sectionLabel: {
    color: colors.textSoft,
    fontSize: typography.micro,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  slotList: {
    gap: spacing.md,
  },
})
