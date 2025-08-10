
'use client'

import { usePrivy } from '@privy-io/react-auth'
import Image from 'next/image'
import { useState } from 'react'

interface SidebarProps {
  onSelectView: (view: string) => void
  selectedView: string
}

export const Sidebar = ({ onSelectView, selectedView }: SidebarProps) => {
  const { authenticated, login, logout } = usePrivy()
  const [isExpanded, setIsExpanded] = useState(true)

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'create', label: 'Create', icon: '✨' },
    { id: 'coins', label: 'All Coins', icon: '💰' },
    { id: 'mint', label: 'Mint', icon: '🎯' },
    { id: 'buy', label: 'Buy', icon: '🛒' },
    { id: 'sell', label: 'Sell', icon: '💸' },
  ]

  return (
    <div className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-40 transition-all duration-300 ${
      isExpanded ? 'w-64' : 'w-16'
    }`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Image src={'/zorb.svg'} alt={'Zora Zorb Logo'} height={40} width={40} />
            {isExpanded && (
              <span className="text-xl font-semibold text-gray-900">Minting App</span>
            )}
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
              ←
            </div>
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-4">
          <nav className="space-y-2 px-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors text-left ${
                  selectedView === item.id
                    ? 'bg-black text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                {isExpanded && (
                  <span className="font-medium truncate">{item.label}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* User Section */}
        <div className="border-t border-gray-200 p-4">
          <button
            onClick={!authenticated ? login : logout}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl border-2 border-black transition-colors ${
              isExpanded ? 'justify-start' : 'justify-center'
            } hover:bg-gray-100`}
          >
            <span className="text-xl flex-shrink-0">👤</span>
            {isExpanded && (
              <span className="font-medium">
                {authenticated ? 'Logout' : 'Login'}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
