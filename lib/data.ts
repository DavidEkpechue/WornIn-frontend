import type { ClothingItem, Outfit, SlotType, UserProfile } from './types'

export const currentUser: UserProfile = {
  id: 'user-1',
  name: 'Maya Chen',
  username: 'mayastyle',
  avatar: '/avatar-maya.jpg',
  bio: 'Curating moments through fabric and form.',
  styleIdentity: ['Minimal', 'Streetwear', 'Contemporary'],
  followers: 2847,
  following: 412,
  outfits: [],
  closetPreview: []
}

export const catalogItems: ClothingItem[] = [
  {
    id: 'item-1',
    name: 'Oversized Blazer',
    brand: 'COS',
    category: 'Outerwear',
    image: '/item-jacket.jpg',
    status: 'owned',
    slot: 'top'
  },
  {
    id: 'item-2',
    name: 'Cashmere Sweater',
    brand: 'Everlane',
    category: 'Tops',
    image: '/item-sweater.jpg',
    status: 'owned',
    slot: 'top'
  },
  {
    id: 'item-3',
    name: 'Wide Leg Trousers',
    brand: 'Arket',
    category: 'Bottoms',
    image: '/item-pants.jpg',
    status: 'for-sale',
    price: 120,
    slot: 'bottom'
  },
  {
    id: 'item-4',
    name: 'Leather Crossbody',
    brand: 'A.P.C.',
    category: 'Accessories',
    image: '/item-bag.jpg',
    status: 'owned',
    slot: 'accessories'
  }
]

export const closetItems: ClothingItem[] = [
  catalogItems[0],
  catalogItems[2],
  catalogItems[3]
]

const markersBySlot: Record<SlotType, { top: string; left: string }> = {
  headwear: { top: '17%', left: '54%' },
  top: { top: '38%', left: '52%' },
  bottom: { top: '60%', left: '50%' },
  shoes: { top: '78%', left: '51%' },
  accessories: { top: '50%', left: '70%' }
}

const buildMarkers = (items: ClothingItem[]) =>
  items.map((item) => {
    const slot = item.slot ?? 'accessories'

    return {
      itemId: item.id,
      top: markersBySlot[slot].top,
      left: markersBySlot[slot].left
    }
  })

export const feedOutfits: Outfit[] = [
  {
    id: 'outfit-1',
    image: '/fashion-1.jpg',
    user: {
      id: 'user-2',
      name: 'Kai Williams',
      username: 'kaiwears',
      avatar: '/avatar-2.jpg'
    },
    caption: 'Effortless layering for the season transition',
    tags: ['Minimal', 'Streetwear', 'Fall'],
    items: [catalogItems[0], catalogItems[2]],
    likes: 234,
    comments: 18,
    saved: false,
    markers: buildMarkers([catalogItems[0], catalogItems[2]])
  },
  {
    id: 'outfit-2',
    image: '/fashion-2.jpg',
    user: {
      id: 'user-3',
      name: 'Sofia Laurent',
      username: 'sofialaurent',
      avatar: '/avatar-3.jpg'
    },
    caption: 'Neutral tones, endless possibilities',
    tags: ['Casual Luxury', 'Neutral', 'Weekend'],
    items: [catalogItems[1], catalogItems[3]],
    likes: 189,
    comments: 24,
    saved: true,
    markers: buildMarkers([catalogItems[1], catalogItems[3]])
  },
  {
    id: 'outfit-3',
    image: '/fashion-3.jpg',
    user: currentUser,
    caption: 'When architecture meets wardrobe',
    tags: ['Contemporary', 'Tailored', 'Minimal'],
    items: [catalogItems[0], catalogItems[2], catalogItems[3]],
    likes: 312,
    comments: 42,
    saved: false,
    markers: buildMarkers([catalogItems[0], catalogItems[2], catalogItems[3]]),
    posted: true
  },
  {
    id: 'outfit-4',
    image: '/fashion-4.jpg',
    user: {
      id: 'user-4',
      name: 'James Noir',
      username: 'jamesnoir',
      avatar: '/avatar-4.jpg'
    },
    caption: 'Evening silhouettes',
    tags: ['Evening', 'Silk', 'Refined'],
    items: [catalogItems[1]],
    likes: 456,
    comments: 31,
    saved: false,
    markers: buildMarkers([catalogItems[1]])
  }
]

export const slotLabels: Record<SlotType, string> = {
  headwear: 'Headwear',
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  accessories: 'Accessories'
}
