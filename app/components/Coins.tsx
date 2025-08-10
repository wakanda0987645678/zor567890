
"use client";

import { useState, useEffect } from "react";

interface Coin {
  id: string;
  name: string;
  explorerLink: string;
}

export const Coins = () => {
  const [coins, setCoins] = useState<Coin[]>([]);

  useEffect(() => {
    const storedCoins = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("createdCoins") || "[]") : [];
    setCoins(storedCoins);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-4xl font-bold">All Created Coins</h1>
      {coins.length === 0 ? (
        <p className="text-lg text-gray-500">No coins created yet. Create your first coin using the Create section.</p>
      ) : (
        <div className="grid gap-6">
          {coins.map((coin) => (
            <div key={coin.id} className="border-2 border-black p-6 flex flex-col gap-4">
              <h3 className="text-2xl font-semibold">{coin.name}</h3>
              <a 
                href={coin.explorerLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-600 hover:text-blue-800 underline text-lg"
              >
                View on Basescan Sepolia ↗
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
