'use client';

import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { Floor, Room } from '../types/game';

interface Floor2DProps {
  floor: Floor;
  onRoomEnter: (room: Room) => void;
  onExitFloor: () => void;
}

interface CharacterPosition {
  x: number;
  y: number;
}

export default function Floor2D({ floor, onRoomEnter, onExitFloor }: Floor2DProps) {
  const { state, dispatch } = useGame();
  const [characterPos, setCharacterPos] = useState<CharacterPosition>({ x: 100, y: 100 });
  const [keys, setKeys] = useState<Set<string>>(new Set());
  const [nearbyRoom, setNearbyRoom] = useState<Room | null>(null);
  const [showInteractionPrompt, setShowInteractionPrompt] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number>();

  // Floor dimensions and layout
  const FLOOR_WIDTH = 1200;
  const FLOOR_HEIGHT = 800;
  const CHARACTER_SIZE = 32;
  const ROOM_SIZE = 120;
  const INTERACTION_DISTANCE = 80;

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys(prev => new Set(prev).add(e.key.toLowerCase()));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys(prev => {
        const newKeys = new Set(prev);
        newKeys.delete(e.key.toLowerCase());
        return newKeys;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Character movement
  useEffect(() => {
    const moveCharacter = () => {
      setCharacterPos(prev => {
        let newX = prev.x;
        let newY = prev.y;
        const speed = 3;

        if (keys.has('a') || keys.has('arrowleft')) {
          newX = Math.max(CHARACTER_SIZE / 2, prev.x - speed);
        }
        if (keys.has('d') || keys.has('arrowright')) {
          newX = Math.min(FLOOR_WIDTH - CHARACTER_SIZE / 2, prev.x + speed);
        }
        if (keys.has('w') || keys.has('arrowup')) {
          newY = Math.max(CHARACTER_SIZE / 2, prev.y - speed);
        }
        if (keys.has('s') || keys.has('arrowdown')) {
          newY = Math.min(FLOOR_HEIGHT - CHARACTER_SIZE / 2, prev.y + speed);
        }

        return { x: newX, y: newY };
      });
    };

    const gameLoop = () => {
      moveCharacter();
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [keys]);

  // Check for room proximity
  useEffect(() => {
    const checkRoomProximity = () => {
      let closestRoom: Room | null = null;
      let minDistance = Infinity;

      floor.rooms.forEach(room => {
        const roomCenterX = room.position.x + ROOM_SIZE / 2;
        const roomCenterY = room.position.y + ROOM_SIZE / 2;
        const distance = Math.sqrt(
          Math.pow(characterPos.x - roomCenterX, 2) + 
          Math.pow(characterPos.y - roomCenterY, 2)
        );

        if (distance < INTERACTION_DISTANCE && distance < minDistance) {
          minDistance = distance;
          closestRoom = room;
        }
      });

      setNearbyRoom(closestRoom);
      setShowInteractionPrompt(!!closestRoom);
    };

    checkRoomProximity();
  }, [characterPos, floor.rooms]);

  // Handle room interaction
  const handleRoomInteraction = () => {
    if (nearbyRoom) {
      onRoomEnter(nearbyRoom);
    }
  };

  // Handle space bar or E key for interaction
  useEffect(() => {
    const handleInteraction = (e: KeyboardEvent) => {
      if ((e.key === ' ' || e.key === 'e' || e.key === 'E') && nearbyRoom) {
        e.preventDefault();
        handleRoomInteraction();
      }
    };

    window.addEventListener('keydown', handleInteraction);
    return () => window.removeEventListener('keydown', handleInteraction);
  }, [nearbyRoom]);

  // Render the floor
  const renderFloor = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, FLOOR_WIDTH, FLOOR_HEIGHT);

    // Draw floor background
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, FLOOR_WIDTH, FLOOR_HEIGHT);

    // Draw floor pattern
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    for (let x = 0; x < FLOOR_WIDTH; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, FLOOR_HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y < FLOOR_HEIGHT; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(FLOOR_WIDTH, y);
      ctx.stroke();
    }

    // Draw rooms
    floor.rooms.forEach(room => {
      const isNearby = nearbyRoom?.id === room.id;
      const isCompleted = room.isCompleted;
      
      // Room shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(room.position.x + 4, room.position.y + 4, ROOM_SIZE, ROOM_SIZE);
      
      // Room background
      if (isCompleted) {
        ctx.fillStyle = '#10b981';
      } else if (isNearby) {
        ctx.fillStyle = '#3b82f6';
      } else {
        ctx.fillStyle = '#6b7280';
      }
      ctx.fillRect(room.position.x, room.position.y, ROOM_SIZE, ROOM_SIZE);
      
      // Room border
      ctx.strokeStyle = isNearby ? '#60a5fa' : '#9ca3af';
      ctx.lineWidth = isNearby ? 3 : 2;
      ctx.strokeRect(room.position.x, room.position.y, ROOM_SIZE, ROOM_SIZE);
      
      // Room label
      ctx.fillStyle = 'white';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(
        room.name, 
        room.position.x + ROOM_SIZE / 2, 
        room.position.y + ROOM_SIZE / 2 - 5
      );
      
      // Room status
      ctx.font = '12px Arial';
      ctx.fillText(
        isCompleted ? '✓' : 'Enter', 
        room.position.x + ROOM_SIZE / 2, 
        room.position.y + ROOM_SIZE / 2 + 15
      );
    });

    // Draw character
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(characterPos.x, characterPos.y, CHARACTER_SIZE / 2, 0, 2 * Math.PI);
    ctx.fill();
    
    // Character border
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Character face
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('👤', characterPos.x, characterPos.y + 6);
  };

  // Game loop for rendering
  useEffect(() => {
    const renderLoop = () => {
      renderFloor();
      requestAnimationFrame(renderLoop);
    };
    renderLoop();
  }, [characterPos, nearbyRoom, floor.rooms]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="relative">
        {/* Floor Canvas */}
        <canvas
          ref={canvasRef}
          width={FLOOR_WIDTH}
          height={FLOOR_HEIGHT}
          className="border-2 border-white/20 rounded-lg shadow-2xl"
        />

        {/* UI Overlay */}
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
          <h2 className="text-xl font-bold mb-2">{floor.name}</h2>
          <p className="text-sm opacity-80 mb-2">{floor.description}</p>
          <div className="text-xs space-y-1">
            <div>Use WASD to move</div>
            <div>Press E or Space near rooms to enter</div>
            <div>Completed rooms: {floor.rooms.filter(r => r.isCompleted).length}/{floor.rooms.length}</div>
          </div>
        </div>

        {/* Interaction Prompt */}
        {showInteractionPrompt && nearbyRoom && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
            <div className="text-center">
              <div className="font-bold">{nearbyRoom.name}</div>
              <div className="text-sm opacity-90">Press E or Space to enter</div>
            </div>
          </div>
        )}

        {/* Player Stats */}
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
          <h3 className="font-semibold mb-2">Player Stats</h3>
          <div className="space-y-1 text-sm">
            <div>Level: {state.player.level}</div>
            <div>XP: {state.player.xp}</div>
            <div>Eco Points: {state.player.ecoPoints}</div>
            <div>Streak: {state.player.streak} days</div>
          </div>
        </div>

        {/* Exit Button */}
        <button
          onClick={onExitFloor}
          className="absolute bottom-4 left-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          ← Exit Floor
        </button>

        {/* Floor Progress */}
        <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
          <div className="text-sm mb-2">Floor Progress</div>
          <div className="w-32 bg-white/20 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${(floor.rooms.filter(r => r.isCompleted).length / floor.rooms.length) * 100}%` 
              }}
            />
          </div>
          <div className="text-xs mt-1">
            {floor.rooms.filter(r => r.isCompleted).length} / {floor.rooms.length} rooms completed
          </div>
        </div>
      </div>
    </div>
  );
}
