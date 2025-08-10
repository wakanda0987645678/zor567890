'use client'

import { usePrivy } from '@privy-io/react-auth'
import Image from 'next/image'

interface HeaderProps {
  onSelectView: (view: string) => void
  selectedView: string
}

export const Header = ({ onSelectView, selectedView }: HeaderProps) => {
  const { authenticated, login, logout } = usePrivy()

  return (
    <header className="relative md:fixed md:top-0 md:left-64 md:right-0 z-50 bg-white border-b border-gray-200">
      <div className="flex justify-between items-center px-4 md:px-10 py-4 md:py-6">
        {/* Mobile header content */}
        <div className="flex items-center justify-between w-full md:hidden">
          <Image src={'/zorb.svg'} alt={'Zora Zorb Logo'} height={40} width={40} />
          <button
            className="flex items-center border-2 border-black px-4 py-2 hover:border-gray-400 hover:text-gray-400"
            onClick={!authenticated ? login : logout}
          >
            <div className="text-lg">{authenticated ? 'Logout' : 'Login'}</div>
          </button>
        </div>

        {/* Desktop header content */}
        <div className="hidden md:flex items-center justify-between w-full">
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-black focus:border-black text-lg"
                placeholder="Search..."
              />
            </div>
          </div>

          {/* Login/Logout Button */}
          <button
            className="flex items-center border-2 border-black px-8 py-3 rounded-lg hover:border-gray-400 hover:text-gray-400 transition-colors ml-6"
            onClick={!authenticated ? login : logout}
          >
            <div className="text-lg font-medium">{authenticated ? 'Logout' : 'Login'}</div>
          </button>
        </div>
      </div>
    </header>
  )
}
