import { useContext } from 'react'
import { DemoContext } from './demoContextValue'

export function useDemoContext() {
  const context = useContext(DemoContext)

  if (!context) {
    throw new Error('useDemoContext must be used within DemoProvider')
  }

  return context
}
