import React, { useMemo, useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FeedItemSheet } from '../components/FeedItemSheet'
import { OutfitCard } from '../components/OutfitCard'
import { useAutoHideNavOnScroll } from '../hooks/useAutoHideNavOnScroll'
import { colors, spacing, typography } from '../theme'
import type { ClothingItem, Outfit } from '../types'

interface FeedScreenProps {
  outfits: Outfit[]
  savedItemIds: string[]
  onSaveItem: (item: ClothingItem) => void
}

const filters = ['For You', 'Following', 'Trending', 'Streetwear', 'Minimal']

export function FeedScreen({ outfits, savedItemIds, onSaveItem }: FeedScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('For You')
  const [activeItem, setActiveItem] = useState<ClothingItem | null>(null)
  const scrollHandlers = useAutoHideNavOnScroll()

  const isSaved = activeItem ? savedItemIds.includes(activeItem.id) : false
  const filteredOutfits = useMemo(() => {
    if (selectedFilter === 'For You') return outfits
    if (selectedFilter === 'Following') return outfits.filter((outfit) => outfit.user.id !== 'user-1')
    if (selectedFilter === 'Trending') return outfits.filter((outfit) => outfit.likes >= 200)

    return outfits.filter((outfit) => outfit.tags.includes(selectedFilter))
  }, [outfits, selectedFilter])

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={styles.kicker}>Discovery</Text>
          <Text style={styles.title}>wornin</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="search-outline" size={20} color={colors.text} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filteredOutfits}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onScroll={scrollHandlers.onScroll}
        scrollEventThrottle={scrollHandlers.scrollEventThrottle}
        ListHeaderComponent={
          <View style={styles.filterRow}>
            {filters.map((filter) => (
              <Pressable
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[styles.filterPill, selectedFilter === filter && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, selectedFilter === filter && styles.filterTextActive]}>{filter}</Text>
              </Pressable>
            ))}
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        renderItem={({ item }) => <OutfitCard outfit={item} onMarkerPress={setActiveItem} />}
      />

      <FeedItemSheet
        visible={Boolean(activeItem)}
        item={activeItem}
        isSaved={isSaved}
        onClose={() => setActiveItem(null)}
        onSave={(item) => {
          onSaveItem(item)
          setActiveItem(item)
        }}
      />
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
    paddingBottom: spacing.md,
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
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: 180,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  filterPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.surfaceMuted,
  },
  filterPillActive: {
    backgroundColor: colors.text,
  },
  filterText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.background,
  },
})
