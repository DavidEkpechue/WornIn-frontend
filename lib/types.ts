export type ItemStatus = 'owned' | 'for-sale' | 'sold'

export type SlotType = 'headwear' | 'top' | 'bottom' | 'shoes' | 'accessories'

export interface ClothingItem {
  id: string
  name: string
  brand: string
  category: string
  image: string
  status: ItemStatus
  price?: number
  slot?: SlotType
}

export interface EquippedOutfit {
  headwear?: ClothingItem
  top?: ClothingItem
  bottom?: ClothingItem
  shoes?: ClothingItem
  accessories?: ClothingItem
}

export interface OutfitMarker {
  itemId: string
  top: string
  left: string
}

export interface Outfit {
  id: string
  image?: string
  user: {
    id: string
    name: string
    username: string
    avatar: string
  }
  caption: string
  tags: string[]
  items: ClothingItem[]
  likes: number
  comments: number
  saved: boolean
  markers?: OutfitMarker[]
  posted?: boolean
}

export interface UserProfile {
  id: string
  name: string
  username: string
  avatar: string
  bio: string
  styleIdentity: string[]
  followers: number
  following: number
  outfits: Outfit[]
  closetPreview: ClothingItem[]
}

export interface ClosetCollection {
  id: string
  name: string
  description: string
  previewItems: ClothingItem[]
  count: number
}

export type Screen = 'onboarding' | 'feed' | 'closet' | 'profile' | 'builder' | 'messages'
export type NavItem = 'home' | 'closet' | 'create' | 'messages' | 'profile'
export type ClosetTab = 'items' | 'outfits' | 'collections'
