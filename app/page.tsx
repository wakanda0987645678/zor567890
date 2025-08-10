
'use client'

import { Buy } from '@/app/components/Buy'
import { Coins } from '@/app/components/Coins'
import { Create } from '@/app/components/Create'
import { Mint } from '@/app/components/Mint'
import { Profile } from '@/app/components/Profile'
import { Sell } from '@/app/components/Sell'
import { Header } from '@/app/components/Header'
import { useNavigation } from './components/ClientLayout'
import Image from 'next/image'
import { usePrivy } from '@privy-io/react-auth'
import { useState, useEffect } from 'react'

export default function Home() {
  const { selectedView, setSelectedView } = useNavigation()
  const { authenticated } = usePrivy()

  const renderContent = () => {
    switch (selectedView) {
      case 'profile':
        return <Profile />
      case 'create':
        return <Create />
      case 'mint':
        return <Mint />
      case 'buy':
        return <Buy />
      case 'sell':
        return <Sell />
      case 'coins':
        return <Coins />
      default:
        return <ZoraFeed />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSelectView={setSelectedView} selectedView={selectedView} />
      
      <div className="flex justify-center">
        {/* Main Content */}
        <main className="flex-1 max-w-2xl pt-20 md:pt-24 px-4">
          <div className="w-full">
            {selectedView === 'home' ? <ZoraFeed /> : renderContent()}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:flex w-80 flex-col fixed right-0 h-screen pt-24">
          <div className="p-6">
            <SuggestedFollows />
          </div>
        </aside>
      </div>
    </div>
  )
}

const SidebarItem = ({ icon, label, active = false, onClick }: {
  icon: string
  label: string
  active?: boolean
  onClick: () => void
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 w-full p-3 rounded-lg text-left transition-colors ${
      active ? 'bg-black text-white' : 'hover:bg-gray-100'
    }`}
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{label}</span>
  </button>
)

const ZoraFeed = () => {
  const [feedPosts, setFeedPosts] = useState([])

  useEffect(() => {
    // Load user-created posts from localStorage
    const userPosts = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('feedPosts') || '[]') : []
    
    const mockNFTs = [
      {
        id: 1,
        creator: 'cryptochef76',
        image: '/zorb.svg',
        title: 'Chef Character',
        price: '0.05 ETH',
        likes: 12,
        comments: 3,
        buyers: ['NBS', '21 others'],
        isUserCreated: false
      },
      {
        id: 2,
        creator: 'lovemollyfever',
        image: '/zorb.svg',
        title: 'Abstract Art',
        price: '0.08 ETH',
        likes: 28,
        comments: 7,
        buyers: ['Alice', '15 others'],
        isUserCreated: false
      }
    ]

    // Combine user posts with mock posts, user posts first
    const allPosts = [...userPosts, ...mockNFTs]
    setFeedPosts(allPosts)
  }, [])

  return (
    <div className="space-y-6 p-6">
      {feedPosts.map((nft) => (
        <NFTCard key={nft.id} nft={nft} />
      ))}
    </div>
  )
}

const NFTCard = ({ nft }: { nft: any }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
    {/* Header */}
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
        <span className="font-medium">{nft.creator}</span>
        {nft.isUserCreated && (
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">New</span>
        )}
      </div>
      <button className="text-gray-400 hover:text-gray-600">
        <span>•••</span>
      </button>
    </div>

    {/* Image */}
    <div className="aspect-square bg-gradient-to-br from-cyan-400 to-teal-400 relative">
      <Image 
        src={nft.image} 
        alt={nft.title}
        fill
        className="object-cover"
      />
    </div>

    {/* Footer */}
    <div className="p-4 space-y-3">
      {/* Title and Description for user posts */}
      {nft.isUserCreated && (
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900">{nft.title}</h3>
          {nft.description && (
            <p className="text-sm text-gray-600">{nft.description}</p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-gray-600 hover:text-red-500">
            <span>♥</span>
            <span>{nft.likes || 0}</span>
          </button>
          <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500">
            <span>💬</span>
            <span>{nft.comments || 0}</span>
          </button>
          {nft.explorerLink ? (
            <a 
              href={nft.explorerLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-800"
            >
              <span>↗</span>
            </a>
          ) : (
            <button className="text-gray-600 hover:text-gray-800">
              <span>↗</span>
            </button>
          )}
        </div>
        <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600">
          {nft.isUserCreated ? 'Mint' : 'Buy'}
        </button>
      </div>

      {/* Price */}
      <div className="flex items-center gap-2">
        <span className="text-green-600 font-medium">▲ {nft.price}</span>
      </div>

      {/* Buyers */}
      {nft.buyers && nft.buyers.length > 0 && (
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Bought by <strong>{nft.buyers[0]}</strong> and <strong>{nft.buyers[1]}</strong></span>
        </div>
      )}

      {/* Creator */}
      <div className="text-sm text-gray-600">
        <span>{nft.creator}</span>
      </div>

      {/* Add Comment */}
      <div className="pt-2">
        <input 
          type="text" 
          placeholder="Add a comment..."
          className="w-full text-sm text-gray-600 placeholder-gray-400 border-none outline-none"
        />
      </div>
    </div>
  </div>
)

const SuggestedFollows = () => {
  const suggestions = [
    { name: 'behoggspider', avatar: '🕷️' },
    { name: 'kelsells', avatar: '🎨' },
    { name: 'li_gabat', avatar: '🦋' }
  ]

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Suggested follows</h3>
      <div className="space-y-4">
        {suggestions.map((user, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                {user.avatar}
              </div>
              <span className="font-medium text-gray-900">{user.name}</span>
            </div>
            <button className="bg-black text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-800">
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
