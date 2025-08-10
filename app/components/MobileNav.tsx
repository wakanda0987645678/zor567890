
'use client'

import { usePrivy } from '@privy-io/react-auth'
import Image from 'next/image'
import { useState } from 'react'
import { LoadingSpinner } from './Loading'

interface MobileNavProps {
  onSelectView: (view: string) => void
  selectedView: string
}

export const MobileNav = ({ onSelectView, selectedView }: MobileNavProps) => {
  const { authenticated, login, logout } = usePrivy()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'create', label: 'Create', icon: '✨' },
    { id: 'coins', label: 'All Coins', icon: '💰' },
    { id: 'mint', label: 'Mint', icon: '🎯' },
    { id: 'buy', label: 'Buy', icon: '🛒' },
    { id: 'sell', label: 'Sell', icon: '💸' },
  ]

  const handleLogin = async () => {
    setIsLoggingIn(true)
    try {
      if (authenticated) {
        await logout()
      } else {
        await login()
      }
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setIsLoggingIn(false)
      setIsMenuOpen(false)
    }
  }

  const handleMenuItemClick = (itemId: string) => {
    onSelectView(itemId)
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Image src={'/zorb.svg'} alt={'Zora Zorb Logo'} height={32} width={32} />
            <span className="text-lg font-semibold text-gray-900">Minting App</span>
          </div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-gray-800 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
              }`}></span>
              <span className={`bg-gray-800 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`bg-gray-800 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
              }`}></span>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Menu Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <span className="text-xl font-semibold text-gray-900">Menu</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 py-4">
            <nav className="space-y-2 px-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-colors text-left ${
                    selectedView === item.id
                      ? 'bg-black text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-lg font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Login Button */}
          <div className="border-t border-gray-200 p-4">
            <button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-xl border-2 border-black transition-colors hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingIn ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span className="text-lg font-medium">
                    {authenticated ? 'Logging out...' : 'Logging in...'}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-2xl">👤</span>
                  <span className="text-lg font-medium">
                    {authenticated ? 'Logout' : 'Login'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30 lg:hidden">
        <div className="flex justify-around py-2">
          {menuItems.slice(0, 5).map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuItemClick(item.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                selectedView === item.id
                  ? 'text-black'
                  : 'text-gray-500'
              }`}
            >
              <span className="text-xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}
