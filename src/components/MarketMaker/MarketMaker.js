import React, { useState } from 'react';
import { Plus, Settings, TrendingUp, DollarSign, Users } from 'lucide-react';

const MarketMaker = () => {
  const [newMarket, setNewMarket] = useState({
    question: '',
    description: '',
    category: 'general',
    endDate: '',
    initialYesPrice: 0.5,
    initialNoPrice: 0.5
  });

  const [createdMarkets, setCreatedMarkets] = useState([
    {
      id: 1,
      question: "Will AI replace 50% of jobs by 2030?",
      description: "Prediction market for AI job displacement",
      category: "technology",
      endDate: "2024-12-31",
      yesPrice: 0.65,
      noPrice: 0.35,
      volume: 125000,
      participants: 89,
      status: "active"
    },
    {
      id: 2,
      question: "Will renewable energy exceed 50% of global electricity by 2025?",
      description: "Market for renewable energy adoption",
      category: "environment",
      endDate: "2025-12-31",
      yesPrice: 0.42,
      noPrice: 0.58,
      volume: 78000,
      participants: 45,
      status: "active"
    }
  ]);

  const handleCreateMarket = (e) => {
    e.preventDefault();
    
    const market = {
      id: Date.now(),
      ...newMarket,
      volume: 0,
      participants: 0,
      status: "active"
    };

    setCreatedMarkets(prev => [market, ...prev]);
    setNewMarket({
      question: '',
      description: '',
      category: 'general',
      endDate: '',
      initialYesPrice: 0.5,
      initialNoPrice: 0.5
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/20';
      case 'paused': return 'text-yellow-400 bg-yellow-400/20';
      case 'closed': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Markets Created</p>
              <p className="text-2xl font-bold text-white">{createdMarkets.length}</p>
            </div>
            <Plus className="h-8 w-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Volume</p>
              <p className="text-2xl font-bold text-white">
                ${createdMarkets.reduce((sum, market) => sum + market.volume, 0).toLocaleString()}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Participants</p>
              <p className="text-2xl font-bold text-white">
                {createdMarkets.reduce((sum, market) => sum + market.participants, 0)}
              </p>
            </div>
            <Users className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Markets</p>
              <p className="text-2xl font-bold text-white">
                {createdMarkets.filter(market => market.status === 'active').length}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create New Market */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Create New Market</h3>
          </div>
          <form onSubmit={handleCreateMarket} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Market Question</label>
              <input
                type="text"
                value={newMarket.question}
                onChange={(e) => setNewMarket(prev => ({ ...prev, question: e.target.value }))}
                placeholder="e.g., Will Bitcoin reach $100,000 by end of 2024?"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                value={newMarket.description}
                onChange={(e) => setNewMarket(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Provide additional context for your market..."
                rows={3}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <select
                  value={newMarket.category}
                  onChange={(e) => setNewMarket(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="general">General</option>
                  <option value="crypto">Cryptocurrency</option>
                  <option value="stocks">Stocks</option>
                  <option value="politics">Politics</option>
                  <option value="sports">Sports</option>
                  <option value="technology">Technology</option>
                  <option value="environment">Environment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">End Date</label>
                <input
                  type="date"
                  value={newMarket.endDate}
                  onChange={(e) => setNewMarket(prev => ({ ...prev, endDate: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Initial YES Price</label>
                <input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={newMarket.initialYesPrice}
                  onChange={(e) => setNewMarket(prev => ({ 
                    ...prev, 
                    initialYesPrice: parseFloat(e.target.value),
                    initialNoPrice: 1 - parseFloat(e.target.value)
                  }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Initial NO Price</label>
                <input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={newMarket.initialNoPrice}
                  onChange={(e) => setNewMarket(prev => ({ 
                    ...prev, 
                    initialNoPrice: parseFloat(e.target.value),
                    initialYesPrice: 1 - parseFloat(e.target.value)
                  }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-colors"
            >
              Create Market
            </button>
          </form>
        </div>

        {/* Your Markets */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Your Markets</h3>
          </div>
          <div className="divide-y divide-gray-700 max-h-96 overflow-y-auto">
            {createdMarkets.length === 0 ? (
              <div className="p-6 text-center text-gray-400">
                No markets created yet
              </div>
            ) : (
              createdMarkets.map((market) => (
                <div key={market.id} className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-white font-medium text-sm">{market.question}</h4>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(market.status)}`}>
                      {market.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-xs mb-3">{market.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center space-x-4">
                      <span>Volume: ${market.volume.toLocaleString()}</span>
                      <span>Participants: {market.participants}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-green-400">YES {market.yesPrice}</span>
                      <span className="text-red-400">NO {market.noPrice}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 flex space-x-2">
                    <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs transition-colors">
                      <Settings className="h-3 w-3 inline mr-1" />
                      Manage
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors">
                      View
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketMaker;
