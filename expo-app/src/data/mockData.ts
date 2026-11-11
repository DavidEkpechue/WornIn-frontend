import type {
  BuilderSelection,
  ClothingItem,
  Outfit,
  OutfitMarker,
  SlotType,
  UserProfile,
} from '../types'

export const slotLabels: Record<SlotType, string> = {
  headwear: 'Headwear',
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  accessories: 'Accessories',
}

const markerMap: Record<SlotType, Omit<OutfitMarker, 'itemId'>> = {
  headwear: { top: 0.18, left: 0.52 },
  top: { top: 0.36, left: 0.52 },
  bottom: { top: 0.6, left: 0.5 },
  shoes: { top: 0.8, left: 0.5 },
  accessories: { top: 0.49, left: 0.72 },
}

const makeMarkers = (items: ClothingItem[]) =>
  items.map((item) => ({
    itemId: item.id,
    top: markerMap[item.slot].top,
    left: markerMap[item.slot].left,
  }))

export const currentUser: UserProfile = {
  id: 'user-1',
  name: 'Maya Chen',
  username: 'mayachen',
  avatarUrl:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  bio: 'Curating moments through fabric and form.',
  styleTags: ['Minimal', 'Streetwear', 'Contemporary'],
  followers: 2847,
  following: 412,
}

export const closetCatalog: ClothingItem[] = [
  {
    id: 'item-1',
    name: 'Wool Cap',
    brand: 'Ami',
    category: 'Headwear',
    imageUrl:
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=700&q=80',
    status: 'owned',
    slot: 'headwear',
  },
  {
    id: 'item-2',
    name: 'Oversized Blazer',
    brand: 'COS',
    category: 'Top',
    imageUrl:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80',
    status: 'owned',
    slot: 'top',
  },
  {
    id: 'item-3',
    name: 'Cream Knit',
    brand: 'Lemaire',
    category: 'Top',
    imageUrl:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80',
    status: 'owned',
    slot: 'top',
  },
  {
    id: 'item-4',
    name: 'Wide Leg Trouser',
    brand: 'Arket',
    category: 'Bottom',
    imageUrl:
      'https://images.unsplash.com/photo-1506629905607-d9f41f8d3d07?auto=format&fit=crop&w=700&q=80',
    status: 'for-sale',
    price: 120,
    slot: 'bottom',
  },
  {
    id: 'item-5',
    name: 'Leather Loafer',
    brand: 'Hereu',
    category: 'Shoes',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    status: 'owned',
    slot: 'shoes',
  },
  {
    id: 'item-6',
    name: 'Crossbody Bag',
    brand: 'A.P.C.',
    category: 'Accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80',
    status: 'owned',
    slot: 'accessories',
  },
  {
    id: 'item-7',
    name: 'Chain Necklace',
    brand: 'Tom Wood',
    category: 'Accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=80',
    status: 'sold',
    slot: 'accessories',
  },
]

export const initialFeedOutfits: Outfit[] = [
  {
    id: 'outfit-1',
    imageUrl:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    user: {
      id: 'user-2',
      name: 'Kai Williams',
      username: 'kaiwears',
      avatarUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    },
    postedAt: 'Today',
    caption: 'Effortless layering for the season transition',
    tags: ['Minimal', 'Streetwear', 'Fall'],
    items: [closetCatalog[1], closetCatalog[3], closetCatalog[5]],
    markers: makeMarkers([closetCatalog[1], closetCatalog[3], closetCatalog[5]]),
    likes: 234,
    comments: 18,
    saved: false,
  },
  {
    id: 'outfit-2',
    imageUrl:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
    user: {
      id: 'user-3',
      name: 'Sofia Laurent',
      username: 'sofialaurent',
      avatarUrl:
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
    },
    postedAt: 'Yesterday',
    caption: 'Neutral tones, endless possibilities',
    tags: ['Contemporary', 'Neutral', 'Weekend'],
    items: [closetCatalog[2], closetCatalog[3], closetCatalog[4]],
    markers: makeMarkers([closetCatalog[2], closetCatalog[3], closetCatalog[4]]),
    likes: 189,
    comments: 24,
    saved: true,
  },
  {
    id: 'outfit-3',
    imageUrl:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    user: currentUser,
    postedAt: 'Apr 16',
    caption: 'When architecture meets wardrobe',
    tags: ['Tailored', 'Minimal', 'Evening'],
    items: [closetCatalog[0], closetCatalog[1], closetCatalog[3], closetCatalog[4]],
    markers: makeMarkers([closetCatalog[0], closetCatalog[1], closetCatalog[3], closetCatalog[4]]),
    likes: 312,
    comments: 42,
    saved: false,
    posted: true,
  },
]

export const initialClosetItems = [...closetCatalog]

export const initialMessages = [
  {
    id: 'message-1',
    name: 'Sofia Laurent',
    username: 'sofialaurent',
    avatarUrl:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
    text: 'That blazer and trouser pairing is unreal.',
    time: '2m',
    unread: true,
  },
  {
    id: 'message-2',
    name: 'Kai Williams',
    username: 'kaiwears',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    text: 'Saved your latest look for reference.',
    time: '1h',
    unread: true,
  },
  {
    id: 'message-3',
    name: 'James Noir',
    username: 'jamesnoir',
    avatarUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    text: 'That crossbody would work perfectly with my last post.',
    time: '3h',
    unread: false,
  },
]

const generatedCaptions = [
  'Quiet tailoring with a softer finish',
  'Built for late light and clean lines',
  'A sharper silhouette with less noise',
  'Texture first, everything else restrained',
]

export const selectionToItems = (selection: BuilderSelection) =>
  (Object.keys(slotLabels) as SlotType[]).flatMap((slot) => (selection[slot] ? [selection[slot]!] : []))

export const createGeneratedOutfit = (
  items: ClothingItem[],
  posted = false,
): Outfit => {
  const seed = items.reduce((total, item) => total + item.name.length + item.id.length, 0)

  return {
    id: `generated-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    user: currentUser,
    postedAt: posted ? 'Now' : 'Draft',
    caption: generatedCaptions[seed % generatedCaptions.length],
    tags: [...new Set([currentUser.styleTags[0], currentUser.styleTags[1], items[0]?.category ?? 'Curated'])].slice(0, 3),
    items,
    markers: makeMarkers(items),
    likes: posted ? 0 : 12,
    comments: 0,
    posted,
  }
}
