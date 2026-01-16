
import React from 'react';

const FabricBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* Sun */}
      <div className="absolute top-10 right-10 w-28 h-28 bg-yellow-400 rounded-full border-4 border-yellow-200 shadow-[0_10px_20px_rgba(0,0,0,0.1)] stitch-border z-10">
        <div className="absolute inset-0 flex items-center justify-center opacity-40">
           {/* Rays */}
           {[...Array(8)].map((_, i) => (
             <div key={i} className="absolute w-20 h-2 bg-yellow-200 rounded-full" style={{ transform: `rotate(${i * 45}deg) translateX(40px)` }}></div>
           ))}
        </div>
      </div>

      {/* Rainbow - High Volume Fabric Layering */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-90 scale-125">
        <div className="relative">
           {/* Shadow layer */}
           <div className="absolute w-[800px] h-[400px] border-[50px] border-black/5 rounded-t-full top-4 left-4 blur-md"></div>
           
           <div className="absolute w-[800px] h-[400px] border-[50px] border-red-400 rounded-t-full top-0 left-0 shadow-inner"></div>
           <div className="absolute w-[700px] h-[350px] border-[50px] border-orange-400 rounded-t-full top-[50px] left-[50px] shadow-inner"></div>
           <div className="absolute w-[600px] h-[300px] border-[50px] border-yellow-400 rounded-t-full top-[100px] left-[100px] shadow-inner"></div>
           <div className="absolute w-[500px] h-[250px] border-[50px] border-green-400 rounded-t-full top-[150px] left-[150px] shadow-inner"></div>
           <div className="absolute w-[400px] h-[200px] border-[50px] border-blue-400 rounded-t-full top-[200px] left-[200px] shadow-inner"></div>
           <div className="absolute w-[300px] h-[150px] border-[50px] border-purple-400 rounded-t-full top-[250px] left-[250px] shadow-inner"></div>
           
           {/* White Cloud Endings */}
           <div className="absolute top-[380px] -left-10 w-40 h-20 bg-white rounded-full stitch-border shadow-md"></div>
           <div className="absolute top-[380px] left-[700px] w-40 h-20 bg-white rounded-full stitch-border shadow-md"></div>
        </div>
      </div>

      {/* Clouds - Layered Paper Style */}
      <div className="absolute top-24 left-[10%] w-48 h-24">
        <div className="absolute top-2 left-2 w-full h-full bg-black/5 rounded-full blur-sm"></div>
        <div className="absolute top-0 left-0 w-32 h-20 bg-white rounded-full border-4 border-dashed border-sky-100 shadow-inner"></div>
        <div className="absolute top-6 left-16 w-32 h-20 bg-white rounded-full border-4 border-dashed border-sky-100 shadow-inner"></div>
      </div>

      <div className="absolute top-48 right-[15%] w-56 h-28">
        <div className="absolute top-2 left-2 w-full h-full bg-black/5 rounded-full blur-sm"></div>
        <div className="absolute top-4 left-0 w-36 h-24 bg-white rounded-full border-4 border-dashed border-sky-100 shadow-inner"></div>
        <div className="absolute top-0 left-20 w-36 h-24 bg-white rounded-full border-4 border-dashed border-sky-100 shadow-inner"></div>
      </div>

      {/* Hills with Felt Texture */}
      <div className="absolute bottom-0 left-0 w-full h-[35%] flex items-end">
        <div className="w-[60%] h-full bg-[#4ade80] rounded-t-[100%] -translate-x-20 stitch-border shadow-[inset_0_10px_40px_rgba(0,0,0,0.1)] opacity-95"></div>
        <div className="w-[60%] h-[85%] bg-[#22c55e] rounded-t-[100%] translate-x-20 stitch-border shadow-[inset_0_10px_40px_rgba(0,0,0,0.1)] opacity-95"></div>
      </div>
    </div>
  );
};

export default FabricBackground;
