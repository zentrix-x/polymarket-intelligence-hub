import React, { useState } from 'react';
import { Brain, Send, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';

const AIAssistant = ({ portfolio }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI trading assistant. I can help you analyze markets, suggest trades, and provide insights based on your portfolio. What would you like to know?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage, portfolio);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput, portfolio) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('bitcoin') || input.includes('btc')) {
      return {
        id: Date.now() + 1,
        type: 'ai',
        content: "Based on current market analysis, Bitcoin shows strong momentum with institutional adoption increasing. The $100K target by end of 2024 has a 65% probability according to current market prices. Consider your risk tolerance before making large positions.",
        timestamp: new Date().toISOString(),
        suggestions: [
          { type: 'buy', text: 'Consider a small YES position on Bitcoin reaching $100K' },
          { type: 'analyze', text: 'Review technical indicators for entry timing' }
        ]
      };
    }
    
    if (input.includes('portfolio') || input.includes('position')) {
      const totalValue = portfolio.balance + portfolio.positions.reduce((sum, pos) => sum + (pos.shares * pos.price), 0);
      return {
        id: Date.now() + 1,
        type: 'ai',
        content: `Your current portfolio value is $${totalValue.toLocaleString()}. You have ${portfolio.positions.length} open positions. Consider diversifying across different market categories to reduce risk.`,
        timestamp: new Date().toISOString(),
        suggestions: [
          { type: 'diversify', text: 'Add positions in different market sectors' },
          { type: 'review', text: 'Review position sizes relative to total portfolio' }
        ]
      };
    }
    
    if (input.includes('recession') || input.includes('economy')) {
      return {
        id: Date.now() + 1,
        type: 'ai',
        content: "Economic indicators suggest mixed signals. While inflation is cooling, employment remains strong. The probability of a 2024 recession is currently at 45% based on market sentiment. Monitor leading economic indicators closely.",
        timestamp: new Date().toISOString(),
        suggestions: [
          { type: 'hedge', text: 'Consider hedging positions against economic uncertainty' },
          { type: 'monitor', text: 'Watch for changes in Fed policy and employment data' }
        ]
      };
    }
    
    // Default response
    return {
      id: Date.now() + 1,
      type: 'ai',
      content: "I can help you with market analysis, trade suggestions, portfolio optimization, and risk management. Try asking about specific markets, your portfolio performance, or general trading strategies.",
      timestamp: new Date().toISOString(),
      suggestions: [
        { type: 'analyze', text: 'Ask about specific market trends' },
        { type: 'strategy', text: 'Get personalized trading recommendations' }
      ]
    };
  };

  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'buy': return <TrendingUp className="h-4 w-4" />;
      case 'analyze': return <Brain className="h-4 w-4" />;
      case 'diversify': return <Lightbulb className="h-4 w-4" />;
      case 'hedge': return <AlertTriangle className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Chat Interface */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 h-96 flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-green-400" />
            <h3 className="text-lg font-semibold text-white">AI Trading Assistant</h3>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'user' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-700 text-gray-100'
              }`}>
                <p className="text-sm">{message.content}</p>
                {message.suggestions && (
                  <div className="mt-2 space-y-1">
                    {message.suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-center space-x-2 text-xs text-gray-300">
                        {getSuggestionIcon(suggestion.type)}
                        <span>{suggestion.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-700 text-gray-100 px-4 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t border-gray-700">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me about markets, trading, or your portfolio..."
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setInputMessage("Analyze my current portfolio performance")}
          className="bg-gray-800 hover:bg-gray-700 border border-gray-700 p-4 rounded-lg text-left transition-colors"
        >
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-5 w-5 text-green-400" />
            <span className="text-white font-medium">Portfolio Analysis</span>
          </div>
          <p className="text-sm text-gray-400">Get insights on your current positions and performance</p>
        </button>
        
        <button
          onClick={() => setInputMessage("What are the best trading opportunities right now?")}
          className="bg-gray-800 hover:bg-gray-700 border border-gray-700 p-4 rounded-lg text-left transition-colors"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Lightbulb className="h-5 w-5 text-yellow-400" />
            <span className="text-white font-medium">Market Opportunities</span>
          </div>
          <p className="text-sm text-gray-400">Discover trending markets and trading ideas</p>
        </button>
        
        <button
          onClick={() => setInputMessage("Help me manage risk in my portfolio")}
          className="bg-gray-800 hover:bg-gray-700 border border-gray-700 p-4 rounded-lg text-left transition-colors"
        >
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <span className="text-white font-medium">Risk Management</span>
          </div>
          <p className="text-sm text-gray-400">Get advice on position sizing and risk control</p>
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;
