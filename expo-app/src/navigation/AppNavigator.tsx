import React, { useMemo, useState } from 'react'
import { NavigationContainer, DarkTheme, createNavigationContainerRef } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { FloatingNav } from '../components/FloatingNav'
import {
  createGeneratedOutfit,
  currentUser,
  initialClosetItems,
  initialFeedOutfits,
  selectionToItems,
} from '../data/mockData'
import { OutfitBuilderScreen } from '../screens/OutfitBuilderScreen'
import { ClosetScreen } from '../screens/ClosetScreen'
import { FeedScreen } from '../screens/FeedScreen'
import { MessagesScreen } from '../screens/MessagesScreen'
import { ProfileScreen } from '../screens/ProfileScreen'
import { NavVisibilityProvider } from './NavVisibilityContext'
import { colors } from '../theme'
import type { BuilderSelection, ClothingItem, Outfit, RootTabParamList } from '../types'

const Tab = createBottomTabNavigator<RootTabParamList>()
const navigationRef = createNavigationContainerRef<RootTabParamList>()

export function AppNavigator() {
  const [closetItems, setClosetItems] = useState<ClothingItem[]>(initialClosetItems)
  const [feedOutfits, setFeedOutfits] = useState<Outfit[]>(initialFeedOutfits)
  const [userOutfits, setUserOutfits] = useState<Outfit[]>(
    initialFeedOutfits.filter((outfit) => outfit.user.id === currentUser.id),
  )

  const savedItemIds = useMemo(() => closetItems.map((item) => item.id), [closetItems])

  const handleSaveItem = (item: ClothingItem) => {
    setClosetItems((previous) => {
      if (previous.some((entry) => entry.id === item.id)) {
        return previous
      }

      return [{ ...item, status: 'owned' }, ...previous]
    })
  }

  const handleCreateOutfit = (selection: BuilderSelection, posted: boolean) => {
    const items = selectionToItems(selection)

    if (items.length === 0) {
      return null
    }

    const outfit = createGeneratedOutfit(items, posted)

    setUserOutfits((previous) => [outfit, ...previous])

    if (posted) {
      setFeedOutfits((previous) => [outfit, ...previous])
      if (navigationRef.isReady()) {
        navigationRef.navigate('Home')
      }
    }

    return outfit
  }

  return (
    <NavVisibilityProvider>
      <NavigationContainer
        ref={navigationRef}
        theme={{
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            background: colors.background,
            card: colors.background,
            border: colors.border,
            primary: colors.accent,
            text: colors.text,
            notification: colors.accent,
          },
        }}
      >
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            sceneStyle: { backgroundColor: colors.background },
          }}
          tabBar={(props) => <FloatingNav {...props} />}
        >
          <Tab.Screen name="Home">
            {() => (
              <FeedScreen
                outfits={feedOutfits}
                savedItemIds={savedItemIds}
                onSaveItem={handleSaveItem}
              />
            )}
          </Tab.Screen>

          <Tab.Screen name="Closet">
            {() => <ClosetScreen items={closetItems} outfits={userOutfits} />}
          </Tab.Screen>

          <Tab.Screen name="Create">
            {() => (
              <OutfitBuilderScreen
                items={closetItems}
                onSaveOutfit={(selection) => handleCreateOutfit(selection, false)}
                onPostOutfit={(selection) => handleCreateOutfit(selection, true)}
              />
            )}
          </Tab.Screen>

          <Tab.Screen name="Messages" component={MessagesScreen} />

          <Tab.Screen name="Profile">
            {() => (
              <ProfileScreen
                user={currentUser}
                closetItems={closetItems}
                outfits={userOutfits}
                onOpenCloset={() => navigationRef.navigate('Closet')}
              />
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </NavVisibilityProvider>
  )
}
