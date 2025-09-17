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
   <div className="relative w-[300px] h-[600px]">
  {/* Tower image */}
  <img 
    src="/assets/tower.jpg" 
    alt="EcoVerse Tower" 
    className="w-full h-full object-contain"
  />

  {/* Floors overlay (clickable areas) */}
  {towerFloors.map((floor, index) => (
    <div
      key={floor.id}
      className="absolute left-1/2 -translate-x-1/2 w-[80%]"
      style={{
        bottom: `${index * 100 + 20}px`, // adjust spacing to align with your tower image
      }}
    >
      <button
        onClick={() => handleFloorSelect(floor)}
        disabled={!floor.isUnlocked}
        className={`
          w-full p-2 rounded-lg text-white font-bold flex justify-between items-center
          ${getFloorStatus(floor) === 'locked' ? 'bg-gray-600/70 cursor-not-allowed' : 'bg-blue-600/70 hover:bg-blue-700/70'}
        `}
      >
        <span>{floor.name}</span>

        {/* Character image only for current floor */}
        {state.currentFloor?.id === floor.id && (
          <img 
            src="/assets/character.jpg" 
            alt="Character" 
            className="w-6 h-6 object-contain"
          />
        )}
      </button>
    </div>
  ))}
</div>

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
