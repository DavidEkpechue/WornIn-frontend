export type RootTabParamList = {
  Home: undefined
  Closet: undefined
  Create: undefined
  Messages: undefined
  Profile: undefined
}

export type ItemStatus = 'owned' | 'for-sale' | 'sold'
export type SlotType = 'headwear' | 'top' | 'bottom' | 'shoes' | 'accessories'

export interface UserSummary {
  id: string
  name: string
  username: string
  avatarUrl: string
}

export interface ClothingItem {
  id: string
  name: string
  brand: string
  category: string
  imageUrl: string
  status: ItemStatus
  slot: SlotType
  price?: number
}

export interface OutfitMarker {
  itemId: string
  top: number
  left: number
}

export interface Outfit {
  id: string
  imageUrl?: string
  user: UserSummary
  postedAt?: string
  caption: string
  tags: string[]
  items: ClothingItem[]
  markers: OutfitMarker[]
  likes: number
  comments: number
  saved?: boolean
  posted?: boolean
}

export interface UserProfile extends UserSummary {
  bio: string
  styleTags: string[]
  followers: number
  following: number
}

export interface ClosetCollection {
  id: string
  name: string
  description: string
  previewItems: ClothingItem[]
  count: number
}

export type BuilderSelection = Partial<Record<SlotType, ClothingItem>>
