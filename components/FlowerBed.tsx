
import React from 'react';

const Flower: React.FC<{ left: string, color: string, scale: number, active: boolean }> = ({ left, color, scale, active }) => {
  if (!active) return null;
  
  return (
    <div 
      className="absolute bottom-4 flex flex-col items-center transition-all duration-500 ease-out" 
      style={{ left, transform: `scale(${scale})` }}
    >
      {/* Petals - Layered for depth */}
      <div className="relative w-16 h-16 flex items-center justify-center animate-bounce" style={{ animationDuration: `${2 + Math.random() * 2}s` }}>
        {/* Shadow */}
        <div className="absolute w-12 h-12 bg-black/10 rounded-full blur-md translate-y-2"></div>
        
        {/* Back Petals */}
        <div className={`absolute w-16 h-16 ${color} opacity-80 rounded-full stitch-border rotate-[22.5deg]`}></div>
        <div className={`absolute w-16 h-16 ${color} opacity-80 rounded-full stitch-border rotate-[67.5deg]`}></div>
        
        {/* Front Petals */}
        <div className={`absolute w-16 h-16 ${color} rounded-full stitch-border`}></div>
        <div className={`absolute w-16 h-16 ${color} rounded-full rotate-45 stitch-border`}></div>
        
        {/* Center */}
        <div className="absolute w-6 h-6 bg-yellow-300 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] border-2 border-yellow-500"></div>
        <div className="absolute w-1 h-1 bg-white/40 rounded-full top-4 left-4"></div>
      </div>
      {/* Stem with leaf */}
      <div className="relative w-2 h-16 bg-green-700 rounded-full shadow-md">
         <div className="absolute top-4 -left-4 w-6 h-3 bg-green-600 rounded-full rotate-[30deg] stitch-border"></div>
         <div className="absolute top-8 -right-4 w-6 h-3 bg-green-600 rounded-full -rotate-[30deg] stitch-border"></div>
      </div>
    </div>
  );
};

interface Props {
  activeFlowers: number[]; // Indices of active flowers
}

const FlowerBed: React.FC<Props> = ({ activeFlowers }) => {
  const flowerConfigs = [
    { left: "8%", color: "bg-pink-400", scale: 0.9 },
    { left: "22%", color: "bg-red-400", scale: 1.1 },
    { left: "36%", color: "bg-purple-400", scale: 1.0 },
    { left: "50%", color: "bg-blue-400", scale: 1.2 },
    { left: "64%", color: "bg-yellow-400", scale: 0.8 },
    { left: "78%", color: "bg-orange-400", scale: 1.0 },
    { left: "92%", color: "bg-pink-300", scale: 1.1 },
  ];

  return (
    <div className="absolute bottom-0 left-0 w-full h-48 pointer-events-none z-10">
      {flowerConfigs.map((config, idx) => (
        <Flower 
          key={idx} 
          left={config.left} 
          color={config.color} 
          scale={config.scale} 
          active={activeFlowers.includes(idx)} 
        />
      ))}
    </div>
  );
};

export default FlowerBed;
