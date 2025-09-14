import React, { useState } from 'react';
import { TrendingUp, DollarSign, History } from 'lucide-react';

const PaperTrading = ({ portfolio, setPortfolio }) => {
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [tradeAmount, setTradeAmount] = useState('');
  const [tradeType, setTradeType] = useState('yes');

  const markets = [
    {
      id: 1,
      question: "Will Bitcoin reach $100,000 by end of 2024?",
      yesPrice: 0.65,
      noPrice: 0.35,
      volume: 1250000
    },
    {
      id: 2,
      question: "Will the S&P 500 close above 5000 this year?",
      yesPrice: 0.72,
      noPrice: 0.28,
      volume: 890000
    }
  ];

  const handleTrade = () => {
    if (!selectedMarket || !tradeAmount) return;

    const amount = parseFloat(tradeAmount);
    const price = tradeType === 'yes' ? selectedMarket.yesPrice : selectedMarket.noPrice;
    const shares = amount / price;

    const newPosition = {
      id: Date.now(),
      market: selectedMarket.question,
      type: tradeType,
      shares: shares,
      price: price,
      amount: amount,
      timestamp: new Date().toISOString()
    };

    setPortfolio(prev => ({
      ...prev,
      balance: prev.balance - amount,
      positions: [...prev.positions, newPosition],
      history: [...prev.history, { ...newPosition, action: 'buy' }]
    }));

    setTradeAmount('');
  };

  const calculatePositionValue = (position) => {
    const currentPrice = tradeType === 'yes' ? selectedMarket?.yesPrice : selectedMarket?.noPrice;
    return position.shares * (currentPrice || position.price);
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Balance</p>
              <p className="text-2xl font-bold text-white">${portfolio.balance.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Positions</p>
              <p className="text-2xl font-bold text-white">{portfolio.positions.length}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Value</p>
              <p className="text-2xl font-bold text-white">
                ${(portfolio.balance + portfolio.positions.reduce((sum, pos) => sum + calculatePositionValue(pos), 0)).toLocaleString()}
              </p>
            </div>
            <History className="h-8 w-8 text-purple-400" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trading Panel */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Place Trade</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Select Market</label>
              <select
                value={selectedMarket?.id || ''}
                onChange={(e) => setSelectedMarket(markets.find(m => m.id === parseInt(e.target.value)))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Choose a market...</option>
                {markets.map(market => (
                  <option key={market.id} value={market.id}>{market.question}</option>
                ))}
              </select>
            </div>

            {selectedMarket && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setTradeType('yes')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      tradeType === 'yes'
                        ? 'border-green-500 bg-green-500/20 text-green-400'
                        : 'border-gray-600 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">YES</div>
                      <div className="text-lg">{selectedMarket.yesPrice}</div>
                    </div>
                  </button>
                  <button
                    onClick={() => setTradeType('no')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      tradeType === 'no'
                        ? 'border-red-500 bg-red-500/20 text-red-400'
                        : 'border-gray-600 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold">NO</div>
                      <div className="text-lg">{selectedMarket.noPrice}</div>
                    </div>
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Amount ($)</label>
                  <input
                    type="number"
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <button
                  onClick={handleTrade}
                  disabled={!tradeAmount || portfolio.balance < parseFloat(tradeAmount)}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-colors"
                >
                  Place Trade
                </button>
              </>
            )}
          </div>
        </div>

        {/* Positions */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Open Positions</h3>
          </div>
          <div className="divide-y divide-gray-700">
            {portfolio.positions.length === 0 ? (
              <div className="p-6 text-center text-gray-400">
                No open positions
              </div>
            ) : (
              portfolio.positions.map((position) => (
                <div key={position.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{position.market}</p>
                      <p className="text-sm text-gray-400">
                        {position.type.toUpperCase()} • {position.shares.toFixed(2)} shares @ ${position.price}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">
                        ${calculatePositionValue(position).toFixed(2)}
                      </p>
                      <p className={`text-sm ${calculatePositionValue(position) > position.amount ? 'text-green-400' : 'text-red-400'}`}>
                        {calculatePositionValue(position) > position.amount ? '+' : ''}
                        ${(calculatePositionValue(position) - position.amount).toFixed(2)}
                      </p>
                    </div>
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

export default PaperTrading;
