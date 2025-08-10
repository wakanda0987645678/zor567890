
'use client'

import { useState, createContext, useContext } from 'react'
import { Header } from '@/app/components/Header'

interface NavigationContextType {
  selectedView: string
  setSelectedView: (view: string) => void
}

const NavigationContext = createContext<NavigationContextType>({
  selectedView: '',
  setSelectedView: () => {},
})

export const useNavigation = () => useContext(NavigationContext)

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [selectedView, setSelectedView] = useState<string>('')

  return (
    <NavigationContext.Provider value={{ selectedView, setSelectedView }}>
      <div className="min-h-screen flex flex-col">
        <Header onSelectView={setSelectedView} selectedView={selectedView} />
        <main className="flex-grow">{children}</main>
      </div>
    </NavigationContext.Provider>
  )
}
'use client'

import { useState, createContext, useContext } from 'react'
import { Header } from '@/app/components/Header'

interface NavigationContextType {
  selectedView: string
  setSelectedView: (view: string) => void
}

const NavigationContext = createContext<NavigationContextType>({
  selectedView: '',
  setSelectedView: () => {},
})

export const useNavigation = () => useContext(NavigationContext)

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [selectedView, setSelectedView] = useState<string>('')

  return (
    <NavigationContext.Provider value={{ selectedView, setSelectedView }}>
      <div className="min-h-screen flex flex-col">
        <Header onSelectView={setSelectedView} selectedView={selectedView} />
        <main className="flex-grow">{children}</main>
      </div>
    </NavigationContext.Provider>
  )
}
