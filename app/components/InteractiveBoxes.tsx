'use client';

interface BoxProps {
  id: string;
  x: number;
  y: number;
  onTouch: (boxId: string) => void;
}

function Box({ id, x, y, onTouch }: BoxProps) {
  return (
    <div
      className="absolute w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg border-2 border-purple-600 shadow-lg cursor-pointer hover:scale-105 transition-transform duration-200 flex items-center justify-center text-white font-bold text-2xl"
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onClick={() => onTouch(id)}
    >
      {id}
    </div>
  );
}

interface InteractiveBoxesProps {
  onBoxTouch: (boxId: string) => void;
}

export default function InteractiveBoxes({ onBoxTouch }: InteractiveBoxesProps) {
  const boxes = [
    { id: 'A', x: 200, y: 150 },
    { id: 'B', x: 500, y: 200 },
    { id: 'C', x: 300, y: 400 },
    { id: 'D', x: 600, y: 350 },
    { id: 'E', x: 100, y: 300 },
  ];

  return (
    <>
      {boxes.map(box => (
        <Box
          key={box.id}
          id={box.id}
          x={box.x}
          y={box.y}
          onTouch={onBoxTouch}
        />
      ))}
    </>
  );
}
