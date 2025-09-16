'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function BoxPage() {
  const params = useParams();
  const router = useRouter();
  const [boxId, setBoxId] = useState<string>('');

  useEffect(() => {
    if (params.id) {
      setBoxId(params.id as string);
    }
  }, [params.id]);

  const handleGoBack = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg border-2 border-purple-600 shadow-lg flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
            {boxId}
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Box {boxId} Opened!
          </h1>
          <p className="text-gray-600 mb-6">
            You successfully touched Box {boxId}! This is a special page just for this box.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-100 rounded-lg p-4">
            <h3 className="font-semibold text-gray-700 mb-2">Box {boxId} Contents:</h3>
            <p className="text-sm text-gray-600">
              {boxId === 'A' && '🎁 A magical gift awaits you!'}
              {boxId === 'B' && '🌟 Discover the secrets of the universe!'}
              {boxId === 'C' && '🔮 Fortune and wisdom lie within!'}
              {boxId === 'D' && '⚡ Power and energy surge through!'}
              {boxId === 'E' && '🎨 Creativity and inspiration flow!'}
            </p>
          </div>

          <button
            onClick={handleGoBack}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            ← Back to Game
          </button>
        </div>
      </div>
    </div>
  );
}
