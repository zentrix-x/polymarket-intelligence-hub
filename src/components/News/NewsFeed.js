import React, { useState, useEffect } from 'react';
import { ExternalLink, Clock, TrendingUp, AlertCircle } from 'lucide-react';

const NewsFeed = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setNews([
        {
          id: 1,
          title: "Bitcoin Surges Past $70,000 as Institutional Adoption Accelerates",
          summary: "Major corporations continue to add Bitcoin to their balance sheets, driving price momentum and market confidence.",
          source: "CoinDesk",
          timestamp: "2 hours ago",
          category: "crypto",
          sentiment: "positive",
          impact: "high"
        },
        {
          id: 2,
          title: "Federal Reserve Signals Potential Rate Cuts Amid Economic Uncertainty",
          summary: "Fed officials hint at possible monetary policy adjustments as inflation data shows signs of cooling.",
          source: "Reuters",
          timestamp: "4 hours ago",
          category: "economy",
          sentiment: "neutral",
          impact: "high"
        },
        {
          id: 3,
          title: "S&P 500 Reaches New All-Time High on Strong Earnings Reports",
          summary: "Technology and healthcare sectors lead market gains as Q4 earnings exceed expectations.",
          source: "Bloomberg",
          timestamp: "6 hours ago",
          category: "stocks",
          sentiment: "positive",
          impact: "medium"
        },
        {
          id: 4,
          title: "Geopolitical Tensions Rise as Trade Disputes Intensify",
          summary: "International trade negotiations face new challenges, potentially impacting global markets.",
          source: "Financial Times",
          timestamp: "8 hours ago",
          category: "politics",
          sentiment: "negative",
          impact: "medium"
        },
        {
          id: 5,
          title: "AI Technology Stocks Rally on Breakthrough Announcements",
          summary: "Major tech companies announce significant AI advancements, driving sector-wide gains.",
          source: "TechCrunch",
          timestamp: "10 hours ago",
          category: "tech",
          sentiment: "positive",
          impact: "medium"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredNews = filter === 'all' 
    ? news 
    : news.filter(item => item.category === filter);

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-400';
      case 'negative': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'high': return <AlertCircle className="h-4 w-4 text-red-400" />;
      case 'medium': return <TrendingUp className="h-4 w-4 text-yellow-400" />;
      default: return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="flex flex-wrap gap-2">
          {['all', 'crypto', 'economy', 'stocks', 'politics', 'tech'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* News List */}
      <div className="space-y-4">
        {filteredNews.map((item) => (
          <div key={item.id} className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:bg-gray-750 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-2 hover:text-green-400 transition-colors cursor-pointer">
                  {item.title}
                </h3>
                <p className="text-gray-300 mb-3">{item.summary}</p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                {getImpactIcon(item.impact)}
                <span className={`text-sm font-medium ${getSentimentColor(item.sentiment)}`}>
                  {item.sentiment}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{item.timestamp}</span>
                </span>
                <span>{item.source}</span>
                <span className="px-2 py-1 bg-gray-700 rounded text-xs">
                  {item.category}
                </span>
              </div>
              <button className="flex items-center space-x-1 text-green-400 hover:text-green-300 transition-colors">
                <ExternalLink className="h-4 w-4" />
                <span className="text-sm">Read More</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Market Impact Summary */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Market Impact Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">
              {news.filter(item => item.sentiment === 'positive').length}
            </div>
            <div className="text-sm text-gray-400">Positive News</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-400 mb-1">
              {news.filter(item => item.sentiment === 'neutral').length}
            </div>
            <div className="text-sm text-gray-400">Neutral News</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400 mb-1">
              {news.filter(item => item.sentiment === 'negative').length}
            </div>
            <div className="text-sm text-gray-400">Negative News</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsFeed;
