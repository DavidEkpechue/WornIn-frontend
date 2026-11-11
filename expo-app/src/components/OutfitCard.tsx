import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { BlurView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { OutfitHero } from './OutfitHero'
import { colors, radius, shadows, spacing, typography } from '../theme'
import type { ClothingItem, Outfit } from '../types'

interface OutfitCardProps {
  outfit: Outfit
  variant?: 'feed' | 'compact'
  onMarkerPress?: (item: ClothingItem) => void
}

interface MarkerProps {
  top: `${number}%`
  left: `${number}%`
  onPress: () => void
}

function AnimatedMarker({ top, left, onPress }: MarkerProps) {
  const pulse = useRef(new Animated.Value(1)).current
  const glow = useRef(new Animated.Value(0.42)).current

  useEffect(() => {
    const loop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1.16,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(glow, {
            toValue: 0.82,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(glow, {
            toValue: 0.42,
            duration: 900,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ]),
    )

    loop.start()
    return () => loop.stop()
  }, [glow, pulse])

  return (
    <Animated.View
      style={[
        styles.markerWrap,
        {
          top,
          left,
          opacity: glow,
          transform: [{ scale: pulse }],
        },
      ]}
    >
      <Pressable
        onPress={(event) => {
          event.stopPropagation()
          onPress()
        }}
        style={styles.marker}
      >
        <View style={styles.markerDot} />
      </Pressable>
    </Animated.View>
  )
}

export function OutfitCard({ outfit, variant = 'feed', onMarkerPress }: OutfitCardProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(Boolean(outfit.saved))
  const [detailsVisible, setDetailsVisible] = useState(false)
  const entryOpacity = useRef(new Animated.Value(0)).current
  const entryTranslateY = useRef(new Animated.Value(20)).current
  const detailsProgress = useRef(new Animated.Value(0)).current
  const likeScale = useRef(new Animated.Value(1)).current
  const saveScale = useRef(new Animated.Value(1)).current

  const isFeed = variant === 'feed'
  const markerMap = useMemo(
    () => new Map(outfit.markers.map((marker) => [marker.itemId, marker])),
    [outfit.markers],
  )

  useEffect(() => {
    Animated.parallel([
      Animated.timing(entryOpacity, {
        toValue: 1,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(entryTranslateY, {
        toValue: 0,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [entryOpacity, entryTranslateY])

  useEffect(() => {
    Animated.timing(detailsProgress, {
      toValue: detailsVisible ? 1 : 0,
      duration: detailsVisible ? 220 : 170,
      easing: detailsVisible ? Easing.out(Easing.cubic) : Easing.in(Easing.quad),
      useNativeDriver: false,
    }).start()
  }, [detailsProgress, detailsVisible])

  const detailHeight = detailsProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 60],
  })

  const detailOpacity = detailsProgress.interpolate({
    inputRange: [0, 0.35, 1],
    outputRange: [0, 0, 1],
  })

  const detailTranslateY = detailsProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 0],
  })

  const animateReaction = (value: Animated.Value) => {
    value.setValue(0.88)
    Animated.spring(value, {
      toValue: 1,
      damping: 8,
      stiffness: 220,
      mass: 0.6,
      useNativeDriver: true,
    }).start()
  }

  const renderActionRow = () => (
    <View style={styles.actionsRow}>
      <View style={styles.leftActions}>
        <Pressable
          onPress={(event) => {
            event.stopPropagation()
            setLiked((value) => !value)
            animateReaction(likeScale)
          }}
          style={styles.action}
        >
          <Animated.View style={{ transform: [{ scale: likeScale }] }}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={19}
              color={liked ? colors.accentStrong : colors.text}
            />
          </Animated.View>
          <Text style={styles.actionText}>{liked ? outfit.likes + 1 : outfit.likes}</Text>
        </Pressable>

        <Pressable
          onPress={(event) => event.stopPropagation()}
          style={styles.action}
        >
          <Ionicons name="chatbubble-outline" size={17} color={colors.text} />
          <Text style={styles.actionText}>{outfit.comments}</Text>
        </Pressable>
      </View>

      <View style={styles.rightActions}>
        <Pressable
          onPress={(event) => event.stopPropagation()}
          style={styles.iconAction}
        >
          <Ionicons name="share-social-outline" size={17} color={colors.text} />
        </Pressable>
        <Pressable
          onPress={(event) => {
            event.stopPropagation()
            setSaved((value) => !value)
            animateReaction(saveScale)
          }}
          style={styles.iconAction}
        >
          <Animated.View style={{ transform: [{ scale: saveScale }] }}>
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={17}
              color={saved ? colors.accentStrong : colors.text}
            />
          </Animated.View>
        </Pressable>
      </View>
    </View>
  )

  if (!isFeed) {
    return (
      <Animated.View
        style={[
          styles.card,
          styles.compactCard,
          {
            opacity: entryOpacity,
            transform: [{ translateY: entryTranslateY }],
          },
        ]}
      >
        <OutfitHero imageUrl={outfit.imageUrl} items={outfit.items} style={StyleSheet.absoluteFillObject} />

        <LinearGradient
          colors={['rgba(0,0,0,0.04)', 'rgba(0,0,0,0.18)', 'rgba(0,0,0,0.78)']}
          style={StyleSheet.absoluteFillObject}
        />

        <View style={styles.compactContent}>
          <View style={styles.captionWrap}>
            <Text style={[styles.caption, styles.compactCaption]}>{outfit.caption}</Text>
          </View>

          <View style={styles.tagsRow}>
            {outfit.tags.slice(0, 2).map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.compactMetaRow}>
            <Text style={styles.compactMetaText}>{outfit.posted ? 'Live on feed' : 'Saved draft'}</Text>
          </View>
        </View>
      </Animated.View>
    )
  }

  return (
    <Pressable onPress={() => setDetailsVisible((value) => !value)}>
      <Animated.View
        style={[
          styles.card,
          styles.feedCard,
          {
            opacity: entryOpacity,
            transform: [{ translateY: entryTranslateY }],
          },
        ]}
      >
        <OutfitHero imageUrl={outfit.imageUrl} items={outfit.items} style={StyleSheet.absoluteFillObject} />

        <LinearGradient
          colors={['rgba(0,0,0,0.02)', 'rgba(0,0,0,0.08)', 'rgba(0,0,0,0.4)']}
          style={StyleSheet.absoluteFillObject}
        />

        {detailsVisible &&
          onMarkerPress &&
          outfit.items.map((item) => {
            const marker = markerMap.get(item.id)

            if (!marker) return null

            return (
              <AnimatedMarker
                key={item.id}
                top={`${marker.top * 100}%`}
                left={`${marker.left * 100}%`}
                onPress={() => onMarkerPress(item)}
              />
            )
          })}

        <View style={styles.feedOverlay}>
          <BlurView intensity={42} tint="dark" style={styles.bottomRail}>
            <View style={styles.identityRow}>
              <View style={styles.userRow}>
                <Image source={{ uri: outfit.user.avatarUrl }} style={styles.avatar} />
                <View style={styles.userMeta}>
                  <Text numberOfLines={1} style={styles.username}>
                    {outfit.user.name}
                  </Text>
                  <Text numberOfLines={1} style={styles.handle}>
                    @{outfit.user.username}
                  </Text>
                </View>
              </View>

              <View style={styles.metaPill}>
                <Text style={styles.metaPillText}>
                  {outfit.postedAt ?? (outfit.posted ? 'Live' : 'Draft')}
                </Text>
              </View>
            </View>

            <Animated.View
              pointerEvents={detailsVisible ? 'auto' : 'none'}
              style={[
                styles.detailsSection,
                {
                  height: detailHeight,
                  opacity: detailOpacity,
                  transform: [{ translateY: detailTranslateY }],
                },
              ]}
            >
              <View style={styles.detailDivider} />
              <Text numberOfLines={1} style={styles.feedCaption}>
                {outfit.caption}
              </Text>
              <View style={styles.feedTagsRow}>
                {outfit.tags.slice(0, 2).map((tag) => (
                  <View key={tag} style={styles.feedTag}>
                    <Text style={styles.feedTagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            {renderActionRow()}
          </BlurView>
        </View>
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  feedCard: {
    minHeight: 560,
  },
  compactCard: {
    minHeight: 240,
  },
  feedOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.md,
  },
  bottomRail: {
    overflow: 'hidden',
    borderRadius: radius.lg,
    backgroundColor: 'rgba(18,14,13,0.46)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: spacing.sm + 2,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm - 2,
  },
  identityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
  },
  userMeta: {
    gap: 2,
    flexShrink: 1,
  },
  username: {
    color: colors.text,
    fontSize: typography.caption - 1,
    fontWeight: '600',
  },
  handle: {
    color: colors.textMuted,
    fontSize: typography.micro - 1,
  },
  metaPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(18,14,13,0.46)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  metaPillText: {
    color: colors.text,
    fontSize: typography.micro - 1,
    fontWeight: '600',
  },
  detailsSection: {
    overflow: 'hidden',
    justifyContent: 'flex-end',
    gap: 6,
  },
  detailDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginTop: 6,
  },
  feedCaption: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionText: {
    color: colors.textMuted,
    fontSize: typography.caption - 1,
    fontWeight: '600',
  },
  iconAction: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(18,14,13,0.34)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  markerWrap: {
    position: 'absolute',
    marginTop: -14,
    marginLeft: -14,
  },
  marker: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.card,
  },
  markerDot: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
  },
  captionWrap: {
    maxWidth: '84%',
  },
  caption: {
    color: colors.text,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  },
  compactCaption: {
    fontSize: 18,
    lineHeight: 24,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  feedTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(18,14,13,0.44)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  feedTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(18,14,13,0.38)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    color: colors.textMuted,
    fontSize: typography.micro,
    fontWeight: '600',
  },
  feedTagText: {
    color: colors.textMuted,
    fontSize: typography.micro - 1,
    fontWeight: '600',
  },
  compactContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.md,
    gap: spacing.sm,
  },
  compactMetaRow: {
    paddingTop: spacing.xs,
  },
  compactMetaText: {
    color: colors.textMuted,
    fontSize: typography.caption,
    fontWeight: '600',
  },
})
