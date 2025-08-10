'use client'

import React, { createContext, useContext, useState } from 'react'
import { Sidebar } from '@/app/components/Sidebar'
import { MobileNav } from '@/app/components/MobileNav'
import { ToastContainer, useToast } from './Toast'

interface NavigationContextType {
  selectedView: string
  setSelectedView: (view: string) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

interface ToastContextType {
  showSuccess: (message: string, duration?: number) => void
  showError: (message: string, duration?: number) => void
  showInfo: (message: string, duration?: number) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const useNavigation = () => {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider')
  }
  return context
}

export const useToastContext = () => {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToastContext must be used within a ToastProvider')
  }
  return context
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [selectedView, setSelectedView] = useState<string>('home')
  const { toasts, removeToast, showSuccess, showError, showInfo } = useToast()

  return (
    <NavigationContext.Provider value={{ selectedView, setSelectedView }}>
      <ToastContext.Provider value={{ showSuccess, showError, showInfo }}>
        <div className="min-h-screen flex">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <Sidebar onSelectView={setSelectedView} selectedView={selectedView} />
          </div>

          {/* Mobile Navigation */}
          <MobileNav onSelectView={setSelectedView} selectedView={selectedView} />

          {/* Toast Container */}
          <ToastContainer toasts={toasts} onRemove={removeToast} />

          {/* Main Content */}
          <main className="flex-1 lg:ml-64 pt-16 pb-20 lg:pt-0 lg:pb-0 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto py-8">
              {children}
            </div>
          </main>
        </div>
      </ToastContext.Provider>
    </NavigationContext.Provider>
  )
}