import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { TreeSystem } from './components/TreeSystem';
import { TopStar } from './components/TopStar';
import { GiftSystem } from './components/GiftSystem';
import { TreeMorphState } from './types';

export default function App() {
  const [treeState, setTreeState] = useState<TreeMorphState>(TreeMorphState.SCATTERED);

  const toggleState = () => {
    setTreeState((prev) => 
      prev === TreeMorphState.SCATTERED 
        ? TreeMorphState.TREE_SHAPE 
        : TreeMorphState.SCATTERED
    );
  };

  return (
    <div className="relative w-full h-screen bg-[#000502]">
      {/* --- UI Overlay --- */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 flex flex-col justify-between p-8">
        
        {/* Header */}
        <header className="flex justify-between items-start">
            <div className="text-white">
                <h1 className="text-3xl md:text-5xl font-serif tracking-wider text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                    ARIX
                </h1>
                <p className="text-emerald-400 text-sm md:text-base tracking-[0.3em] uppercase mt-2">
                    Signature Interactive
                </p>
            </div>
            <div className="text-right text-emerald-800/50 text-xs hidden md:block">
                EST. 2024 <br/> WINTER COLLECTION
            </div>
        </header>

        {/* Center Message - Appears when Scattered */}
        <div 
            className={`
                absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center
                transition-opacity duration-1000 ease-in-out
                ${treeState === TreeMorphState.SCATTERED ? 'opacity-100 delay-500' : 'opacity-0'}
            `}
        >
            <h2 className="text-4xl md:text-7xl font-serif text-rose-200 tracking-widest drop-shadow-[0_0_15px_rgba(255,192,203,0.3)]">
                Merry Christmas
            </h2>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center pointer-events-auto gap-4">
            <p className="text-emerald-200/60 text-xs tracking-widest uppercase mb-2">
                {treeState === TreeMorphState.SCATTERED ? 'Magic Dispersed' : 'Structure Integrity: 100%'}
            </p>
            
            <button 
                onClick={toggleState}
                className={`
                    group relative px-8 py-4 bg-transparent overflow-hidden 
                    border border-[#FFD700]/30 transition-all duration-500 ease-out
                    hover:border-[#FFD700] hover:bg-[#FFD700]/10
                `}
            >
                <span className={`
                    absolute inset-0 w-full h-full bg-[#FFD700]/10 
                    transform origin-left scale-x-0 transition-transform duration-500 ease-out
                    group-hover:scale-x-100
                `}></span>
                <span className="relative text-[#FFD700] font-serif tracking-widest uppercase text-sm md:text-lg">
                    {treeState === TreeMorphState.SCATTERED ? 'Assemble Tree' : 'Release Magic'}
                </span>
            </button>
        </div>

        {/* Footer */}
        <div className="text-center md:text-left">
            <p className="text-[#3a5c45] text-[10px] tracking-widest">
                DRAG TO ROTATE &bull; SCROLL TO ZOOM
            </p>
        </div>
      </div>

      {/* --- 3D Scene --- */}
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: false }}>
        {/* Pass state down to Scene for global effects */}
        <Scene state={treeState} />
        
        <group position={[0, -2, 0]}>
            <TreeSystem state={treeState} />
            <GiftSystem state={treeState} />
            <TopStar state={treeState} />
        </group>

      </Canvas>
    </div>
  );
}