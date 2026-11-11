import React from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ItemCard } from '../components/ItemCard'
import { OutfitCard } from '../components/OutfitCard'
import { ProfileHeader } from '../components/ProfileHeader'
import { useAutoHideNavOnScroll } from '../hooks/useAutoHideNavOnScroll'
import { colors, spacing, typography } from '../theme'
import type { ClothingItem, Outfit, UserProfile } from '../types'

interface ProfileScreenProps {
  user: UserProfile
  closetItems: ClothingItem[]
  outfits: Outfit[]
  onOpenCloset: () => void
}

export function ProfileScreen({ user, closetItems, outfits, onOpenCloset }: ProfileScreenProps) {
  const featuredOutfit = outfits[0]
  const scrollHandlers = useAutoHideNavOnScroll()

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandlers.onScroll}
        scrollEventThrottle={scrollHandlers.scrollEventThrottle}
      >
        <View style={styles.header}>
          <Text style={styles.kicker}>Identity</Text>
          <Text style={styles.title}>Profile</Text>
        </View>

        {featuredOutfit ? <OutfitCard outfit={featuredOutfit} /> : null}

        <ProfileHeader user={user} outfitCount={outfits.length} />

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionLabel}>Closet Preview</Text>
            <Text style={styles.sectionTitle}>Saved pieces feeding your next look</Text>
          </View>

          <Pressable onPress={onOpenCloset}>
            <Text style={styles.link}>View all</Text>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.closetPreviewRow}>
          {closetItems.map((item) => (
            <View key={item.id} style={styles.previewCell}>
              <ItemCard item={item} showStatus={false} onPress={onOpenCloset} />
            </View>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionLabel}>Outfit Grid</Text>
            <Text style={styles.sectionTitle}>Every look built from your loop</Text>
          </View>
        </View>

        <View style={styles.outfitGrid}>
          {outfits.map((outfit) => (
            <View key={outfit.id} style={styles.outfitCell}>
              <OutfitCard outfit={outfit} variant="compact" />
            </View>
          ))}
        </View>
      </ScrollView>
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  sectionLabel: {
    color: colors.textSoft,
    fontSize: typography.micro,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: typography.section,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  link: {
    color: colors.accentStrong,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  closetPreviewRow: {
    gap: spacing.md,
  },
  previewCell: {
    width: 160,
  },
  outfitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  outfitCell: {
    width: '48%',
  },
})
