import Image from "next/image";
import React from "react";

export default function Character() {
  return (
    <div className="character-root">
      <Image
        src="/assets/character.png"
        alt="Character"
        width={80}
        height={80}
        priority
      />
      <style jsx>{`
        .character-root {
          animation: bob 1.4s ease-in-out infinite;
        }
        @keyframes bob {
          0% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
