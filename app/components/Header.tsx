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
      <div className="flex flex-row justify-between items-center px-10 py-6 w-full max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <Image src={'/zorb.svg'} alt={'Zora Zorb Logo'} height={80} width={80} />
          <div className="flex items-center gap-6">
            <button
              onClick={() => onSelectView('create')}
              className={`px-4 py-2 border-2 transition-colors ${
                selectedView === 'create'
                  ? 'border-black bg-black text-white'
                  : 'border-black text-black hover:bg-gray-100'
              }`}
            >
              Create
            </button>
            <button
              onClick={() => onSelectView('coins')}
              className={`px-4 py-2 border-2 transition-colors ${
                selectedView === 'coins'
                  ? 'border-black bg-black text-white'
                  : 'border-black text-black hover:bg-gray-100'
              }`}
            >
              All Coins
            </button>
            <span className="text-lg font-medium text-gray-600">Collector Client:</span>
            <button
              onClick={() => onSelectView('mint')}
              className={`px-4 py-2 border-2 transition-colors ${
                selectedView === 'mint'
                  ? 'border-black bg-black text-white'
                  : 'border-black text-black hover:bg-gray-100'
              }`}
            >
              Mint
            </button>
            <button
              onClick={() => onSelectView('buy')}
              className={`px-4 py-2 border-2 transition-colors ${
                selectedView === 'buy'
                  ? 'border-black bg-black text-white'
                  : 'border-black text-black hover:bg-gray-100'
              }`}
            >
              Buy on Secondary
            </button>
            <button
              onClick={() => onSelectView('sell')}
              className={`px-4 py-2 border-2 transition-colors ${
                selectedView === 'sell'
                  ? 'border-black bg-black text-white'
                  : 'border-black text-black hover:bg-gray-100'
              }`}
            >
              Sell on Secondary
            </button>
          </div>
        </div>
        <button
          className="flex items-center border-2 border-black px-10 py-3 hover:border-gray-400 hover:text-gray-400"
          onClick={!authenticated ? login : logout}
        >
          <div className="text-2xl">{authenticated ? 'Logout' : 'Login'}</div>
        </button>
      </div>
    </header>
  )
}
