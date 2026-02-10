'use client';
import { useState, useEffect, useRef } from 'react';

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    const updatedMessages = [...messages, { text: userMessage, sender: 'user' }];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage,
          history: messages
        }),
      });
      
      const data = await response.json();
      setMessages(prev => [...prev, { text: data.message, sender: 'echo' }]);
    } catch (error) {
      setMessages(prev => [...prev, { text: 'Sorry, something went wrong!', sender: 'echo' }]);
    }
    
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            Echo
          </h1>
          <p className="text-blue-600 text-lg font-medium">Your Personal Ethereum Guide</p>
        </div>
        
        {/* Chat Container */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-20">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16" viewBox="0 0 256 417" fill="none">
                    <path d="M127.961 0L125.713 7.67897V285.168L127.961 287.41L238.993 222.499L127.961 0Z" fill="#8C8C8C"/>
                    <path d="M127.962 0L16.9299 222.499L127.962 287.41V154.159V0Z" fill="#3C3C3B"/>
                    <path d="M127.961 312.188L126.619 313.85V398.478L127.961 402.463L239.018 247.281L127.961 312.188Z" fill="#8C8C8C"/>
                    <path d="M127.962 402.463V312.188L16.9299 247.281L127.962 402.463Z" fill="#3C3C3B"/>
                    <path d="M127.961 287.41L238.993 222.499L127.961 154.159V287.41Z" fill="#141414"/>
                    <path d="M16.9299 222.499L127.962 287.41V154.159L16.9299 222.499Z" fill="#393939"/>
                  </svg>
                </div>
                <p className="text-xl mb-2 text-gray-700">Hi! I'm Echo</p>
                <p className="text-gray-600">Ask me anything about setting up your Ethereum wallet</p>
              </div>
            )}
            
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} items-start gap-2`}>
                {msg.sender === 'echo' && (
                  <div className="flex-shrink-0 w-8 h-8 mt-1">
                    <svg viewBox="0 0 256 417" fill="none">
                      <path d="M127.961 0L125.713 7.67897V285.168L127.961 287.41L238.993 222.499L127.961 0Z" fill="#8C8C8C"/>
                      <path d="M127.962 0L16.9299 222.499L127.962 287.41V154.159V0Z" fill="#3C3C3B"/>
                      <path d="M127.961 312.188L126.619 313.85V398.478L127.961 402.463L239.018 247.281L127.961 312.188Z" fill="#8C8C8C"/>
                      <path d="M127.962 402.463V312.188L16.9299 247.281L127.962 402.463Z" fill="#3C3C3B"/>
                      <path d="M127.961 287.41L238.993 222.499L127.961 154.159V287.41Z" fill="#141414"/>
                      <path d="M16.9299 222.499L127.962 287.41V154.159L16.9299 222.499Z" fill="#393939"/>
                    </svg>
                  </div>
                )}
                <div className={`max-w-[80%] rounded-lg px-4 py-3 ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-900 border border-gray-200'
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start items-start gap-2">
                <div className="flex-shrink-0 w-8 h-8 mt-1">
                  <svg viewBox="0 0 256 417" fill="none">
                    <path d="M127.961 0L125.713 7.67897V285.168L127.961 287.41L238.993 222.499L127.961 0Z" fill="#8C8C8C"/>
                    <path d="M127.962 0L16.9299 222.499L127.962 287.41V154.159V0Z" fill="#3C3C3B"/>
                    <path d="M127.961 312.188L126.619 313.85V398.478L127.961 402.463L239.018 247.281L127.961 312.188Z" fill="#8C8C8C"/>
                    <path d="M127.962 402.463V312.188L16.9299 247.281L127.962 402.463Z" fill="#3C3C3B"/>
                    <path d="M127.961 287.41L238.993 222.499L127.961 154.159V287.41Z" fill="#141414"/>
                    <path d="M16.9299 222.499L127.962 287.41V154.159L16.9299 222.499Z" fill="#393939"/>
                  </svg>
                </div>
                <div className="bg-gray-100 rounded-lg px-4 py-3 border border-gray-200">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex gap-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 bg-white text-gray-900 placeholder-gray-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 border border-gray-300"
                disabled={loading}
                autoFocus
              />
              <button 
                onClick={sendMessage}
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Send
              </button>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          Powered by AI • ethpublic.com
        </div>
      </div>
    </div>
  );
}