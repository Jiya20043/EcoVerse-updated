'use client';

import { useState, useEffect } from 'react';

interface CharacterProps {
  onBoxTouch: (boxId: string) => void;
}

export default function Character({ onBoxTouch }: CharacterProps) {
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [keys, setKeys] = useState<Set<string>>(new Set());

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

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setPosition(prev => {
        let newX = prev.x;
        let newY = prev.y;
        const speed = 3;

        if (keys.has('a') || keys.has('arrowleft')) {
          newX = Math.max(0, prev.x - speed);
        }
        if (keys.has('d') || keys.has('arrowright')) {
          newX = Math.min(window.innerWidth - 40, prev.x + speed);
        }
        if (keys.has('w') || keys.has('arrowup')) {
          newY = Math.max(0, prev.y - speed);
        }
        if (keys.has('s') || keys.has('arrowdown')) {
          newY = Math.min(window.innerHeight - 40, prev.y + speed);
        }

        return { x: newX, y: newY };
      });
    }, 16); // ~60fps

    return () => clearInterval(moveInterval);
  }, [keys]);

  // Check for collision with boxes
  useEffect(() => {
    const checkCollisions = () => {
      const boxes = [
        { id: 'A', x: 200, y: 150, width: 80, height: 80 },
        { id: 'B', x: 500, y: 200, width: 80, height: 80 },
        { id: 'C', x: 300, y: 400, width: 80, height: 80 },
        { id: 'D', x: 600, y: 350, width: 80, height: 80 },
        { id: 'E', x: 100, y: 300, width: 80, height: 80 },
      ];

      boxes.forEach(box => {
        if (
          position.x < box.x + box.width &&
          position.x + 40 > box.x &&
          position.y < box.y + box.height &&
          position.y + 40 > box.y
        ) {
          onBoxTouch(box.id);
        }
      });
    };

    checkCollisions();
  }, [position, onBoxTouch]);

  return (
    <div
      className="absolute w-10 h-10 bg-blue-500 rounded-full border-2 border-blue-700 transition-all duration-75"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(0, 0)',
      }}
    >
      <div className="w-full h-full flex items-center justify-center text-white font-bold text-sm">
        👤
      </div>
    </div>
  );
}
