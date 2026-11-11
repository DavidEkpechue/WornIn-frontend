import { useCallback, useRef } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { useNavVisibility } from '../navigation/NavVisibilityContext'

export function useAutoHideNavOnScroll() {
  const { setVisible } = useNavVisibility()
  const lastOffsetRef = useRef(0)

  useFocusEffect(
    useCallback(() => {
      setVisible(true)
      lastOffsetRef.current = 0
    }, [setVisible]),
  )

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const nextOffset = event.nativeEvent.contentOffset.y
      const delta = nextOffset - lastOffsetRef.current

      if (nextOffset <= 12) {
        setVisible(true)
        lastOffsetRef.current = nextOffset
        return
      }

      if (delta > 10) {
        setVisible(false)
      } else if (delta < -6) {
        setVisible(true)
      }

      lastOffsetRef.current = nextOffset
    },
    [setVisible],
  )

  return {
    onScroll,
    scrollEventThrottle: 16 as const,
  }
}
