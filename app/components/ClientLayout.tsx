
'use client'

import { useState, createContext, useContext } from 'react'
import { Sidebar } from '@/app/components/Sidebar'
import { MobileNav } from '@/app/components/MobileNav'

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
      <div className="min-h-screen flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar onSelectView={setSelectedView} selectedView={selectedView} />
        </div>
        
        {/* Mobile Navigation */}
        <MobileNav onSelectView={setSelectedView} selectedView={selectedView} />
        
        {/* Main Content */}
        <main className="flex-1 lg:ml-64 pt-16 pb-20 lg:pt-0 lg:pb-0 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto py-8">
            {children}
          </div>
        </main>
      </div>
    </NavigationContext.Provider>
  )
}
