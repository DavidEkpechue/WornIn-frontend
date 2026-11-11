import React, { useMemo, useState } from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ClosetGrid } from '../components/ClosetGrid'
import { OutfitCard } from '../components/OutfitCard'
import { useAutoHideNavOnScroll } from '../hooks/useAutoHideNavOnScroll'
import { colors, radius, shadows, spacing, typography } from '../theme'
import type { ClosetCollection, ClothingItem, Outfit } from '../types'

interface ClosetScreenProps {
  items: ClothingItem[]
  outfits: Outfit[]
}

type ClosetTab = 'Items' | 'Outfits' | 'Collections'

const tabs: ClosetTab[] = ['Items', 'Outfits', 'Collections']

export function ClosetScreen({ items, outfits }: ClosetScreenProps) {
  const [activeTab, setActiveTab] = useState<ClosetTab>('Items')
  const scrollHandlers = useAutoHideNavOnScroll()

  const collections = useMemo<ClosetCollection[]>(
    () => [
      {
        id: 'owned',
        name: 'On Rotation',
        description: 'Pieces already saved and ready for the builder.',
        previewItems: items.filter((item) => item.status === 'owned').slice(0, 3),
        count: items.filter((item) => item.status === 'owned').length,
      },
      {
        id: 'market',
        name: 'Market Edit',
        description: 'Sale and sold pieces collected in one view.',
        previewItems: items.filter((item) => item.status !== 'owned').slice(0, 3),
        count: items.filter((item) => item.status !== 'owned').length,
      },
      {
        id: 'looks',
        name: 'Saved Looks',
        description: 'Outfits built from your closet loop.',
        previewItems: outfits.flatMap((outfit) => outfit.items).slice(0, 3),
        count: outfits.length,
      },
    ],
    [items, outfits],
  )

  const collectionToneMap: Record<string, string> = {
    owned: 'Builder Ready',
    market: 'Sale + Archive',
    looks: 'Created Looks',
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={styles.kicker}>Inventory</Text>
          <Text style={styles.title}>Closet</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="search-outline" size={20} color={colors.text} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="options-outline" size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandlers.onScroll}
        scrollEventThrottle={scrollHandlers.scrollEventThrottle}
      >
        {activeTab === 'Items' ? <ClosetGrid items={items} columns={2} /> : null}

        {activeTab === 'Outfits' ? (
          <View style={styles.outfitGrid}>
            {outfits.map((outfit) => (
              <View key={outfit.id} style={styles.outfitCell}>
                <OutfitCard outfit={outfit} variant="compact" />
              </View>
            ))}
          </View>
        ) : null}

        {activeTab === 'Collections' ? (
          <View style={styles.collectionList}>
            {collections.map((collection) => (
              <View key={collection.id} style={styles.collectionCard}>
                <View style={styles.collectionPreview}>
                  <Image
                    source={{ uri: collection.previewItems[0]?.imageUrl ?? collection.previewItems[1]?.imageUrl ?? '' }}
                    style={styles.collectionHero}
                  />

                  {collection.previewItems[1] ? (
                    <Image
                      source={{ uri: collection.previewItems[1].imageUrl }}
                      style={styles.collectionThumbOne}
                    />
                  ) : null}

                  {collection.previewItems[2] ? (
                    <Image
                      source={{ uri: collection.previewItems[2].imageUrl }}
                      style={styles.collectionThumbTwo}
                    />
                  ) : null}
                </View>

                <View style={styles.collectionMeta}>
                  <Text style={styles.collectionTone}>
                    {collectionToneMap[collection.id] ?? 'Curated'}
                  </Text>
                  <Text style={styles.collectionTitle}>{collection.name}</Text>
                  <Text style={styles.collectionCount}>{collection.count} pieces</Text>
                </View>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  titleBlock: {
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
  headerActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: 6,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  tab: {
    flex: 1,
    minHeight: 38,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.card,
  },
  tabText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.text,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: 156,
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
  collectionList: {
    gap: spacing.md,
  },
  collectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
    ...shadows.card,
  },
  collectionPreview: {
    width: 138,
    height: 112,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceSoft,
  },
  collectionHero: {
    width: '100%',
    height: '100%',
  },
  collectionThumbOne: {
    position: 'absolute',
    right: 10,
    bottom: 44,
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.card,
  },
  collectionThumbTwo: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.card,
  },
  collectionMeta: {
    flex: 1,
    gap: 6,
  },
  collectionTone: {
    color: colors.textSoft,
    fontSize: typography.micro,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  collectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  collectionCount: {
    color: colors.accentStrong,
    fontSize: typography.caption,
    fontWeight: '600',
  },
})
