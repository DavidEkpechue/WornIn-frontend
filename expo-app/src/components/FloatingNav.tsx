import React, { useEffect, useRef } from 'react'
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useNavVisibility } from '../navigation/NavVisibilityContext'
import { colors, radius, shadows, spacing, typography } from '../theme'

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  Home: 'home-outline',
  Closet: 'shirt-outline',
  Create: 'add',
  Messages: 'chatbubble-outline',
  Profile: 'person-outline',
}

const activeIconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  Home: 'home',
  Closet: 'shirt',
  Create: 'add',
  Messages: 'chatbubble',
  Profile: 'person',
}

interface NavButtonProps {
  label: string
  iconName: keyof typeof Ionicons.glyphMap
  isFocused: boolean
  isCreate: boolean
  onPress: () => void
}

function NavButton({ label, iconName, isFocused, isCreate, onPress }: NavButtonProps) {
  const focusValue = useRef(new Animated.Value(isFocused ? 1 : 0)).current

  useEffect(() => {
    Animated.spring(focusValue, {
      toValue: isFocused ? 1 : 0,
      damping: 12,
      stiffness: 180,
      mass: 0.8,
      useNativeDriver: true,
    }).start()
  }, [focusValue, isFocused])

  const iconScale = focusValue.interpolate({
    inputRange: [0, 1],
    outputRange: isCreate ? [1, 1.08] : [1, 1.05],
  })

  const dotScale = focusValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 1],
  })

  const labelOpacity = focusValue.interpolate({
    inputRange: [0, 1],
    outputRange: isCreate ? [0.92, 1] : [0.72, 1],
  })

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.item, isCreate && styles.createItem, pressed && styles.pressed]}
    >
      <Animated.View
        style={[
          styles.iconWrap,
          isFocused && !isCreate && styles.iconWrapActive,
          isCreate && styles.createWrap,
          { transform: [{ scale: iconScale }] },
        ]}
      >
        <Ionicons
          name={iconName}
          size={isCreate ? 28 : 20}
          color={isCreate || isFocused ? colors.text : colors.textMuted}
        />
      </Animated.View>

      <Animated.Text
        style={[
          styles.label,
          isFocused && styles.labelActive,
          isCreate && styles.createLabel,
          { opacity: labelOpacity },
        ]}
      >
        {label}
      </Animated.Text>

      {!isCreate ? (
        <Animated.View style={[styles.dot, { opacity: focusValue, transform: [{ scale: dotScale }] }]} />
      ) : null}
    </Pressable>
  )
}

export function FloatingNav({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets()
  const { visible } = useNavVisibility()
  const entryOpacity = useRef(new Animated.Value(0)).current
  const entryTranslateY = useRef(new Animated.Value(24)).current
  const visibilityOpacity = useRef(new Animated.Value(1)).current
  const visibilityTranslateY = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(entryOpacity, {
        toValue: 1,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(entryTranslateY, {
        toValue: 0,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [entryOpacity, entryTranslateY])

  useEffect(() => {
    Animated.parallel([
      Animated.timing(visibilityOpacity, {
        toValue: visible ? 1 : 0,
        duration: visible ? 180 : 140,
        easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(visibilityTranslateY, {
        toValue: visible ? 0 : 84,
        duration: visible ? 200 : 160,
        easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start()
  }, [visibilityOpacity, visibilityTranslateY, visible])

  return (
    <Animated.View
      style={[
        styles.outer,
        {
          paddingBottom: Math.max(insets.bottom, spacing.sm),
          opacity: entryOpacity,
          transform: [{ translateY: entryTranslateY }],
        },
      ]}
      pointerEvents={visible ? 'auto' : 'none'}
    >
      <Animated.View
        style={{
          opacity: visibilityOpacity,
          transform: [{ translateY: visibilityTranslateY }],
        }}
      >
        <View style={styles.bar}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index
            const label = descriptors[route.key].options.tabBarLabel?.toString() ?? route.name
            const isCreate = route.name === 'Create'
            const iconName = isFocused ? activeIconMap[route.name] : iconMap[route.name]

            return (
              <NavButton
                key={route.key}
                label={label}
                iconName={iconName}
                isFocused={isFocused}
                isCreate={isCreate}
                onPress={() => navigation.navigate(route.name)}
              />
            )
          })}
        </View>
      </Animated.View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    bottom: 0,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
    paddingTop: spacing.xs,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(19,15,13,0.76)',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: spacing.xs,
    gap: 4,
  },
  createItem: {
    marginTop: -18,
  },
  pressed: {
    opacity: 0.94,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapActive: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  createWrap: {
    width: 54,
    height: 54,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    ...shadows.glow,
  },
  label: {
    color: colors.textSoft,
    fontSize: 10,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.text,
  },
  createLabel: {
    color: colors.accentStrong,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
})
