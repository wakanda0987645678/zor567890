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
    <header className="relative md:fixed md:top-0 md:left-0 md:right-0 z-50 bg-white border-b border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-10 py-4 md:py-6 w-full max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 w-full md:w-auto">
          <div className="flex items-center justify-between w-full md:w-auto">
            <Image src={'/zorb.svg'} alt={'Zora Zorb Logo'} height={60} width={60} className="md:h-20 md:w-20" />
            <button
              className="md:hidden flex items-center border-2 border-black px-4 py-2 hover:border-gray-400 hover:text-gray-400"
              onClick={!authenticated ? login : logout}
            >
              <div className="text-lg">{authenticated ? 'Logout' : 'Login'}</div>
            </button>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 w-full md:w-auto">
            <div className="grid grid-cols-2 md:flex gap-2 md:gap-4 w-full md:w-auto">
              <button
                onClick={() => onSelectView('create')}
                className={`px-3 py-2 border-2 transition-colors text-sm md:text-base ${
                  selectedView === 'create'
                    ? 'border-black bg-black text-white'
                    : 'border-black text-black hover:bg-gray-100'
                }`}
              >
                Create
              </button>
              <button
                onClick={() => onSelectView('coins')}
                className={`px-3 py-2 border-2 transition-colors text-sm md:text-base ${
                  selectedView === 'coins'
                    ? 'border-black bg-black text-white'
                    : 'border-black text-black hover:bg-gray-100'
                }`}
              >
                All Coins
              </button>
            </div>
            <span className="hidden md:block text-lg font-medium text-gray-600">Collector Client:</span>
            <div className="grid grid-cols-3 md:flex gap-2 md:gap-4 w-full md:w-auto">
              <button
                onClick={() => onSelectView('mint')}
                className={`px-3 py-2 border-2 transition-colors text-sm md:text-base ${
                  selectedView === 'mint'
                    ? 'border-black bg-black text-white'
                    : 'border-black text-black hover:bg-gray-100'
                }`}
              >
                Mint
              </button>
              <button
                onClick={() => onSelectView('buy')}
                className={`px-3 py-2 border-2 transition-colors text-sm md:text-base whitespace-nowrap ${
                  selectedView === 'buy'
                    ? 'border-black bg-black text-white'
                    : 'border-black text-black hover:bg-gray-100'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => onSelectView('sell')}
                className={`px-3 py-2 border-2 transition-colors text-sm md:text-base ${
                  selectedView === 'sell'
                    ? 'border-black bg-black text-white'
                    : 'border-black text-black hover:bg-gray-100'
                }`}
              >
                Sell
              </button>
            </div>
          </div>
        </div>
        <button
          className="hidden md:flex items-center border-2 border-black px-10 py-3 hover:border-gray-400 hover:text-gray-400"
          onClick={!authenticated ? login : logout}
        >
          <div className="text-2xl">{authenticated ? 'Logout' : 'Login'}</div>
        </button>
      </div>
    </header>
  )
}
