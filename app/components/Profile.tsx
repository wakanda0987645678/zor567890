
'use client'

import { usePrivy } from '@privy-io/react-auth'
import { useAccount } from 'wagmi'
import { useState, useEffect } from 'react'

interface UserStats {
  coinsCreated: number
  totalValue: string
  transactions: number
  joinedDate: string
}

interface CreatedCoin {
  id: string
  name: string
  symbol: string
  createdAt: string
  totalSupply: string
  currentPrice: string
}

export function Profile() {
  const { authenticated, user } = usePrivy()
  const { address } = useAccount()
  const [stats, setStats] = useState<UserStats>({
    coinsCreated: 0,
    totalValue: '0.00',
    transactions: 0,
    joinedDate: new Date().toLocaleDateString()
  })
  const [createdCoins, setCreatedCoins] = useState<CreatedCoin[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authenticated && address) {
      // Load real user data from localStorage
      setTimeout(() => {
        const createdCoins = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('createdCoins') || '[]') : []
        const feedPosts = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('feedPosts') || '[]') : []
        
        // Calculate real stats based on user's actual data
        const userCoinsCreated = createdCoins.length
        const totalValue = (userCoinsCreated * 0.05).toFixed(2) // Simple calculation for demo
        const transactions = feedPosts.filter(post => post.isUserCreated).length
        
        setStats({
          coinsCreated: userCoinsCreated,
          totalValue: totalValue,
          transactions: transactions,
          joinedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString() // 7 days ago for demo
        })
        
        // Convert created coins to the expected format
        const formattedCoins = createdCoins.map((coin: any) => ({
          id: coin.id,
          name: coin.name,
          symbol: coin.name.substring(0, 4).toUpperCase(), // Generate symbol from name
          createdAt: new Date().toLocaleDateString(), // Use current date since we don't store creation date
          totalSupply: '100', // Default supply for demo
          currentPrice: '0.01'
        }))
        
        setCreatedCoins(formattedCoins)
        setLoading(false)
      }, 1000)
    }
  }, [authenticated, address])

  if (!authenticated) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Please log in to view your profile</h2>
          <p className="text-gray-600">Connect your wallet to access your dashboard</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user?.wallet?.address?.slice(0, 2).toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {user?.wallet?.address ? `${user.wallet.address.slice(0, 6)}...${user.wallet.address.slice(-4)}` : 'User'}
            </h1>
            <p className="text-gray-600 mt-1">Joined {stats.joinedDate}</p>
            <p className="text-sm text-gray-500 mt-1">Wallet: {address}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-2xl">💰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Portfolio Value</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalValue} ETH</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-2xl">✨</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Coins Created</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.coinsCreated}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <span className="text-2xl">🔄</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Total Transactions</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.transactions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Created Coins */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Your Created Coins</h2>
        </div>
        <div className="p-6">
          {createdCoins.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-4xl mb-4 block">🚀</span>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No coins created yet</h3>
              <p className="text-gray-600">Create your first coin to get started!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Symbol</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Created</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Supply</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {createdCoins.map((coin) => (
                    <tr key={coin.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium text-gray-900">{coin.name}</td>
                      <td className="py-4 px-4 text-gray-600">{coin.symbol}</td>
                      <td className="py-4 px-4 text-gray-600">{coin.createdAt}</td>
                      <td className="py-4 px-4 text-gray-600">{coin.totalSupply}</td>
                      <td className="py-4 px-4 text-gray-600">{coin.currentPrice} ETH</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      
    </div>
  )
}
