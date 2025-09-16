'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Character from './components/Character';
import InteractiveBoxes from './components/InteractiveBoxes';

export default function Home() {
  const router = useRouter();
  const [message, setMessage] = useState('');

  const handleBoxTouch = (boxId: string) => {
    setMessage(`Touching Box ${boxId}...`);
    setTimeout(() => {
      router.push(`/box/${boxId}`);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden">
      {/* Game Area */}
      <div className="relative w-full h-screen">
        <Character onBoxTouch={handleBoxTouch} />
        <InteractiveBoxes onBoxTouch={handleBoxTouch} />
        
        {/* Instructions */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-2">🎮 Character Game</h2>
          <p className="text-sm text-gray-600 mb-2">
            Use <strong>WASD</strong> keys to move your character around the screen.
          </p>
          <p className="text-sm text-gray-600">
            Touch the colored boxes (A-E) to open them!
          </p>
        </div>

        {/* Message Display */}
        {message && (
          <div className="absolute top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
            {message}
          </div>
        )}

        {/* Character Indicator */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              👤
            </div>
            <span className="text-sm font-medium text-gray-700">Your Character</span>
          </div>
        </div>
      </div>
    </div>
  );
}
