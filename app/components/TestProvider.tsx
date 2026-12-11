'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type TestContextValue = {
  testOpen: boolean
  openTest: () => void
  closeTest: () => void
}

const TestContext = createContext<TestContextValue | null>(null)

export function TestProvider({ children }: { children: ReactNode }) {
  const [testOpen, setTestOpen] = useState(false)
  const openTest = useCallback(() => setTestOpen(true), [])
  const closeTest = useCallback(() => setTestOpen(false), [])

  return (
    <TestContext.Provider value={{ testOpen, openTest, closeTest }}>
      {children}
    </TestContext.Provider>
  )
}

export function useTest() {
  const value = useContext(TestContext)
  if (!value) throw new Error('useTest must be used within TestProvider')
  return value
}
