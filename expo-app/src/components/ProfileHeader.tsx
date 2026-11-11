import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { colors, radius, shadows, spacing, typography } from '../theme'
import type { UserProfile } from '../types'

interface ProfileHeaderProps {
  user: UserProfile
  outfitCount: number
  onEditPress?: () => void
  onSharePress?: () => void
}

export function ProfileHeader({ user, outfitCount, onEditPress, onSharePress }: ProfileHeaderProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />

        <View style={styles.identity}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.bio}>{user.bio}</Text>
        </View>
      </View>

      <View style={styles.tagsRow}>
        {user.styleTags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{outfitCount}</Text>
          <Text style={styles.statLabel}>Outfits</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{user.followers.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{user.following}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable onPress={onEditPress} style={({ pressed }) => [styles.primaryAction, pressed && styles.actionPressed]}>
          <Text style={styles.primaryActionText}>Edit Profile</Text>
        </Pressable>

        <Pressable onPress={onSharePress} style={({ pressed }) => [styles.secondaryAction, pressed && styles.actionPressed]}>
          <Text style={styles.secondaryActionText}>Share Profile</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
    ...shadows.card,
  },
  topRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: radius.pill,
  },
  identity: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  bio: {
    color: colors.textMuted,
    fontSize: typography.caption,
    lineHeight: 18,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: 'rgba(217,169,120,0.22)',
  },
  tagText: {
    color: colors.accentStrong,
    fontSize: typography.micro,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  stat: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  statValue: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '700',
  },
  statLabel: {
    color: colors.textSoft,
    fontSize: typography.micro,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  primaryAction: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryAction: {
    flex: 1,
    minHeight: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryActionText: {
    color: colors.background,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  secondaryActionText: {
    color: colors.text,
    fontSize: typography.caption,
    fontWeight: '600',
  },
  actionPressed: {
    opacity: 0.92,
  },
})
