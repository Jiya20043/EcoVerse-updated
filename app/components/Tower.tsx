'use client';

import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { Floor, Room } from '../types/game';
import { towerFloors } from '../data/towerData';
import Floor2D from './Floor2D';

interface TowerProps {
  onRoomEnter: (room: Room) => void;
  onBossBattle: (floor: Floor) => void;
}

export default function Tower({ onRoomEnter, onBossBattle }: TowerProps) {
  const { state, dispatch } = useGame();
  const [selectedFloor, setSelectedFloor] = useState<Floor | null>(null);

  // Initialize floors in game state
  useEffect(() => {
    if (state.floors.length === 0) {
      towerFloors.forEach(floor => {
        dispatch({ type: 'SET_CURRENT_FLOOR', payload: floor });
      });
    }
  }, [state.floors.length, dispatch]);

  const handleFloorSelect = (floor: Floor) => {
    if (floor.isUnlocked) {
      setSelectedFloor(floor);
    }
  };

  const handleExitFloor = () => {
    setSelectedFloor(null);
  };

  const getFloorStatus = (floor: Floor) => {
    if (floor.isCompleted) return 'completed';
    if (floor.isUnlocked) return 'unlocked';
    return 'locked';
  };

  // If a floor is selected, show the 2D floor view
  if (selectedFloor) {
    return (
      <Floor2D 
        floor={selectedFloor}
        onRoomEnter={onRoomEnter}
        onExitFloor={handleExitFloor}
      />
    );
  }

  // Otherwise show the floor selection screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      <div className="relative w-full h-screen flex items-center justify-center">
        {/* Floor Selection */}
        <div className="absolute left-4 top-4 space-y-2 z-10">
          <h2 className="text-white text-xl font-bold mb-4">EcoVerse Tower</h2>
          {towerFloors.map(floor => (
            <button
              key={floor.id}
              onClick={() => handleFloorSelect(floor)}
              className={`w-48 p-3 rounded-lg text-left transition-all duration-200 ${
                getFloorStatus(floor) === 'locked'
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              disabled={!floor.isUnlocked}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{floor.name}</div>
                  <div className="text-sm opacity-75">{floor.theme}</div>
                </div>
                <div className={`w-3 h-3 rounded-full ${
                  getFloorStatus(floor) === 'completed' ? 'bg-green-400' :
                  getFloorStatus(floor) === 'unlocked' ? 'bg-blue-400' : 'bg-gray-400'
                }`} />
              </div>
            </button>
          ))}
        </div>

        {/* Player Stats */}
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
          <h3 className="font-semibold mb-2">Player Stats</h3>
          <div className="space-y-1 text-sm">
            <div>Level: {state.player.level}</div>
            <div>XP: {state.player.xp}</div>
            <div>Eco Points: {state.player.ecoPoints}</div>
            <div>Streak: {state.player.streak} days</div>
          </div>
        </div>

        {/* Instructions */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-4">Welcome to EcoVerse Tower!</h1>
            <p className="text-xl mb-8">Select a floor to begin your eco-adventure</p>
            <div className="text-lg space-y-2">
              <p>🏗️ Each floor represents a different environmental theme</p>
              <p>🚶 Walk around floors and approach rooms to enter them</p>
              <p>🚪 Complete all rooms in a floor to unlock the boss</p>
              <p>⚔️ Defeat the boss to advance to the next floor</p>
              <p>🌟 Earn XP and eco-points for completing challenges</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
