'use client';

import { useState } from 'react';
import { GameProvider } from './context/GameContext';
import Tower from './components/Tower';
import Room from './components/Room';
import { Room as RoomType, Floor } from './types/game';

export default function Home() {
  const [currentView, setCurrentView] = useState<'tower' | 'room' | 'boss'>('tower');
  const [currentRoom, setCurrentRoom] = useState<RoomType | null>(null);
  const [currentFloor, setCurrentFloor] = useState<Floor | null>(null);

  const handleRoomEnter = (room: RoomType) => {
    setCurrentRoom(room);
    setCurrentView('room');
  };

  const handleBossBattle = (floor: Floor) => {
    setCurrentFloor(floor);
    setCurrentView('boss');
  };

  const handleExitRoom = () => {
    setCurrentRoom(null);
    setCurrentView('tower');
  };

  const handleExitBoss = () => {
    setCurrentFloor(null);
    setCurrentView('tower');
  };

  return (
    <GameProvider>
      <div className="min-h-screen">
        {currentView === 'tower' && (
          <Tower 
            onRoomEnter={handleRoomEnter}
            onBossBattle={handleBossBattle}
          />
        )}
        {currentView === 'room' && currentRoom && (
          <Room 
            room={currentRoom}
            onExit={handleExitRoom}
          />
        )}
        {currentView === 'boss' && currentFloor && (
          <div className="min-h-screen bg-gradient-to-br from-red-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">Boss Battle Coming Soon!</h1>
              <p className="text-xl mb-8">Challenge: {currentFloor.boss.name}</p>
              <p className="text-lg mb-8">{currentFloor.boss.description}</p>
              <button
                onClick={handleExitBoss}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Back to Tower
              </button>
            </div>
          </div>
        )}
      </div>
    </GameProvider>
  );
}
