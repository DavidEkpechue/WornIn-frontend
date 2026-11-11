import React, { createContext, ReactNode, useContext, useMemo, useState } from 'react'

interface NavVisibilityValue {
  visible: boolean
  setVisible: (visible: boolean) => void
}

const NavVisibilityContext = createContext<NavVisibilityValue | null>(null)

export function NavVisibilityProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true)

  const value = useMemo(
    () => ({
      visible,
      setVisible,
    }),
    [visible],
  )

  return <NavVisibilityContext.Provider value={value}>{children}</NavVisibilityContext.Provider>
}

export function useNavVisibility() {
  const context = useContext(NavVisibilityContext)

  if (!context) {
    throw new Error('useNavVisibility must be used inside NavVisibilityProvider')
  }

  return context
}
