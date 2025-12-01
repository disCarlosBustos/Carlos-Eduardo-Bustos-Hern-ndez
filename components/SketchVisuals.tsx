import React, { useEffect, useState } from 'react';

// Common stroke styles for that "pencil" look
const strokeStyle = {
  stroke: "#2d3748",
  strokeWidth: "2",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none"
};

const fontStyle = {
  fontFamily: "'Mali', cursive",
  fill: "#1a202c"
};

// 1. The Void / Zero Point
export const VoidVisual = () => (
  <svg viewBox="0 0 200 200" className="w-full h-64 animate-pulse">
    <circle cx="100" cy="100" r="80" stroke="#2d3748" strokeWidth="2" strokeDasharray="4 4" fill="transparent" opacity="0.5" />
    <text x="100" y="105" textAnchor="middle" style={fontStyle} fontSize="24" fontWeight="bold">Potencial Infinito</text>
    <text x="100" y="130" textAnchor="middle" style={fontStyle} fontSize="16" fill="#4a5568">(Categoría Cero)</text>
  </svg>
);

// 2. The First Particle
export const ParticleVisual = () => (
  <svg viewBox="0 0 200 200" className="w-full h-64">
    <path d="M 20 180 Q 100 20 180 180" stroke="#cbd5e0" strokeWidth="2" fill="none" strokeDasharray="5 5" />
    <circle cx="100" cy="100" r="8" fill="#2d3748">
      <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
    </circle>
    <text x="120" y="95" style={fontStyle} fontSize="18" fontWeight="bold">LUZ (Superposición)</text>
    <path d="M 100 100 L 140 60" stroke="#2d3748" markerEnd="url(#arrow)" />
  </svg>
);

// 3. Infinity Loop with Particle Motion (Generate/Opera/Dissolve)
export const LoopVisual = ({ stage }: { stage: 'generate' | 'opera' | 'dissolve' | 'full' }) => {
  // A symmetrical figure-8 path
  const pathData = "M 100 100 C 140 60 190 60 190 100 C 190 140 140 140 100 100 C 60 140 10 140 10 100 C 10 60 60 60 100 100 Z";
  
  return (
    <svg viewBox="-20 -20 240 240" className="w-full h-64">
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#2d3748" />
        </marker>
      </defs>
      
      {/* Background Loop Trace */}
      <path d={pathData} stroke="#e2e8f0" strokeWidth="3" fill="none" />

      {/* Dynamic Parts based on stage */}
      {stage === 'generate' && (
        <>
          {/* Right top loop part */}
           <path d="M 100 100 C 140 60 190 60 190 100" stroke="#2d3748" strokeWidth="3" fill="none" className="animate-[dash_2s_ease-in-out_infinite]" />
          <text x="160" y="40" style={fontStyle} fontSize="20" fontWeight="bold">GENERA</text>
          <text x="160" y="60" style={fontStyle} fontSize="14" fill="#666">Sube (Posibilidad)</text>
        </>
      )}

      {stage === 'opera' && (
        <>
           {/* Right edge */}
          <circle cx="190" cy="100" r="10" fill="#2d3748" />
           <circle cx="190" cy="100" r="20" stroke="#2d3748" strokeWidth="1" fill="none" opacity="0.5">
             <animate attributeName="r" values="20;30;20" dur="1.5s" repeatCount="indefinite" />
           </circle>
          <text x="200" y="80" style={fontStyle} fontSize="20" fontWeight="bold">OPERA</text>
          <text x="200" y="140" style={fontStyle} fontSize="14" fill="#666">Acción Máxima</text>
        </>
      )}

      {stage === 'dissolve' && (
        <>
          {/* Right bottom return */}
          <path d="M 190 100 C 190 140 140 140 100 100" stroke="#2d3748" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
          <text x="100" y="180" style={fontStyle} fontSize="20" fontWeight="bold">DISUELVE</text>
          <text x="100" y="200" style={fontStyle} fontSize="14" fill="#666">Retorno (Integración)</text>
        </>
      )}

      {stage === 'full' && (
        <>
          <path d={pathData} stroke="#2d3748" strokeWidth="3" fill="none" />
           <circle r="6" fill="#ef4444">
            <animateMotion repeatCount="indefinite" dur="3s" path={pathData} />
          </circle>
          <text x="100" y="220" textAnchor="middle" style={fontStyle} fontSize="22" fontWeight="bold">Bucle Continuo</text>
        </>
      )}
    </svg>
  );
};

// 4. The 13 Levels Stack
export const LevelsStackVisual = () => {
  const levels = Array.from({ length: 13 }).map((_, i) => ({
    y: 200 - (i * 15),
    color: `hsl(${i * 25}, 70%, 50%)`,
    width: 100 + (Math.sin(i) * 20) // slight variation
  }));

  return (
    <svg viewBox="0 0 300 300" className="w-full h-80">
      <text x="150" y="20" textAnchor="middle" style={fontStyle} fontSize="18" fontWeight="bold">13 Niveles de Frecuencia</text>
      {levels.map((lvl, i) => (
        <g key={i}>
          <ellipse cx="150" cy={lvl.y} rx={60} ry={15} stroke={lvl.color} strokeWidth="1.5" fill="none" opacity="0.7" />
          <text x="220" y={lvl.y + 5} style={fontStyle} fontSize="12" fill="#666">Nivel {i + 1}</text>
        </g>
      ))}
      <line x1="150" y1="200" x2="150" y2="40" stroke="#2d3748" strokeWidth="1" strokeDasharray="4 4" />
    </svg>
  );
};

// 5. Toroidal Field
export const ToroidVisual = () => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-64 animate-spin-slow">
       <g transform="translate(100,100)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <ellipse 
            key={i} 
            cx="0" cy="0" rx="30" ry="80" 
            stroke="#3b82f6" 
            strokeWidth="1" 
            fill="none" 
            transform={`rotate(${deg})`}
            opacity="0.6"
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#2d3748" />
       </g>
       <text x="100" y="190" textAnchor="middle" style={fontStyle} fontSize="16" fontWeight="bold">Campo Toroidal</text>
    </svg>
  );
};

// 6. Hawkins Scale Chart
export const HawkinsVisual = () => (
  <svg viewBox="0 0 400 250" className="w-full h-64">
    <line x1="50" y1="220" x2="350" y2="220" stroke="#2d3748" strokeWidth="2" />
    <line x1="50" y1="220" x2="50" y2="20" stroke="#2d3748" strokeWidth="2" />
    
    {/* Bars */}
    <rect x="70" y="180" width="40" height="40" fill="#ef4444" opacity="0.8" />
    <text x="90" y="240" textAnchor="middle" style={fontStyle} fontSize="14">Vergüenza</text>
    
    <rect x="140" y="140" width="40" height="80" fill="#f97316" opacity="0.8" />
    <text x="160" y="240" textAnchor="middle" style={fontStyle} fontSize="14">Miedo</text>
    
    <rect x="210" y="100" width="40" height="120" fill="#eab308" opacity="0.8" />
    <text x="230" y="240" textAnchor="middle" style={fontStyle} fontSize="14">Coraje</text>

    <rect x="280" y="40" width="40" height="180" fill="#22c55e" opacity="0.8" />
    <text x="300" y="240" textAnchor="middle" style={fontStyle} fontSize="14">Paz</text>
    
    <text x="25" y="150" transform="rotate(-90, 25, 150)" textAnchor="middle" style={fontStyle} fontSize="16">Nivel Conciencia</text>
    
    {/* Connector Lines */}
    <path d="M 90 180 L 90 160 L 300 160" stroke="#2d3748" strokeDasharray="4 4" fill="none"/>
    <text x="200" y="155" textAnchor="middle" style={fontStyle} fontSize="14" fill="#666">Correspondencia</text>
  </svg>
);

// 10. Cycle Visual
export const CycleVisual = () => (
    <svg viewBox="0 0 300 300" className="w-full h-80">
      <defs>
        <marker id="arrowHead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#2d3748" />
        </marker>
      </defs>

      {/* Central Potential */}
      <circle cx="150" cy="150" r="30" fill="none" stroke="#2d3748" strokeWidth="2" strokeDasharray="4 4"/>
      <text x="150" y="155" textAnchor="middle" style={fontStyle} fontSize="16" fontWeight="bold">Potencia</text>

      {/* Nodes */}
      {/* Top: GENERA */}
      <g transform="translate(150, 50)">
        <circle r="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
        <text x="0" y="5" textAnchor="middle" style={fontStyle} fontSize="16" fontWeight="bold">GENERA</text>
      </g>
      
      {/* Right Bottom: OPERA */}
      <g transform="translate(240, 200)">
        <circle r="25" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
        <text x="0" y="5" textAnchor="middle" style={fontStyle} fontSize="16" fontWeight="bold">OPERA</text>
      </g>

      {/* Left Bottom: DISUELVE */}
      <g transform="translate(60, 200)">
        <circle r="25" fill="#dcfce7" stroke="#22c55e" strokeWidth="2" />
        <text x="0" y="5" textAnchor="middle" style={fontStyle} fontSize="15" fontWeight="bold">DISUELVE</text>
      </g>

      {/* Arrows connecting nodes */}
      {/* GENERA -> OPERA */}
      <path d="M 170 65 Q 220 100 235 175" fill="none" stroke="#2d3748" strokeWidth="2" markerEnd="url(#arrowHead)" />
      
      {/* OPERA -> DISUELVE */}
      <path d="M 215 200 L 85 200" fill="none" stroke="#2d3748" strokeWidth="2" markerEnd="url(#arrowHead)" />
      
      {/* DISUELVE -> GENERA */}
      <path d="M 65 175 Q 80 100 130 65" fill="none" stroke="#2d3748" strokeWidth="2" markerEnd="url(#arrowHead)" />

      {/* Labels for steps */}
      <text x="240" y="120" style={fontStyle} fontSize="14" fill="#666">Surge</text>
      <text x="150" y="220" textAnchor="middle" style={fontStyle} fontSize="14" fill="#666">Actualiza</text>
      <text x="60" y="120" textAnchor="end" style={fontStyle} fontSize="14" fill="#666">Integra</text>

    </svg>
);

// 11. Horizontal Visual (Redesigned per request)
export const HorizontalVisual = () => (
  <svg viewBox="0 0 500 300" className="w-full h-80">
    
    {/* LEFT SIDE: NO ESTO (Hierarchy) */}
    <g transform="translate(50, 50)">
      <text x="50" y="0" textAnchor="middle" style={fontStyle} fontSize="18" fontWeight="bold" fill="#e53e3e">NO ESTO:</text>
      <text x="50" y="30" textAnchor="middle" style={fontStyle} fontSize="14" fill="#4a5568">Nivel 13 (Arriba)</text>
      
      {/* Vertical Lines */}
      <line x1="20" y1="40" x2="20" y2="140" stroke="#a0aec0" strokeWidth="2" />
      <line x1="50" y1="40" x2="50" y2="140" stroke="#a0aec0" strokeWidth="2" />
      <line x1="80" y1="40" x2="80" y2="140" stroke="#a0aec0" strokeWidth="2" />
      
      <text x="50" y="160" textAnchor="middle" style={fontStyle} fontSize="14" fill="#4a5568">Nivel 1 (Abajo)</text>
      <text x="50" y="200" textAnchor="middle" style={fontStyle} fontSize="16" fontWeight="bold" fill="#718096">Jerarquía</text>
      <text x="50" y="220" textAnchor="middle" style={fontStyle} fontSize="14" fill="#718096">"Superior"</text>
    </g>

    {/* SEPARATOR */}
    <line x1="200" y1="20" x2="200" y2="250" stroke="#cbd5e0" strokeWidth="1" strokeDasharray="5 5" />

    {/* RIGHT SIDE: SI ESTO (Holography) */}
    <g transform="translate(250, 50)">
      <text x="125" y="0" textAnchor="middle" style={fontStyle} fontSize="18" fontWeight="bold" fill="#38a169">SÍ ESTO:</text>
      <text x="125" y="30" textAnchor="middle" style={fontStyle} fontSize="14" fill="#2d3748">Nivel 1 = Nivel 6 = Nivel 13</text>
      
      {/* Visual representation of equivalence */}
      <g transform="translate(25, 60)">
         <circle cx="0" cy="0" r="15" fill="#fff" stroke="#3b82f6" strokeWidth="2" />
         <text x="0" y="5" textAnchor="middle" style={fontStyle} fontSize="12">1</text>
         
         <text x="35" y="5" textAnchor="middle" style={fontStyle} fontSize="20" fontWeight="bold">=</text>
         
         <circle cx="70" cy="0" r="15" fill="#fff" stroke="#805ad5" strokeWidth="2" />
         <text x="70" y="5" textAnchor="middle" style={fontStyle} fontSize="12">6</text>

         <text x="105" y="5" textAnchor="middle" style={fontStyle} fontSize="20" fontWeight="bold">=</text>
         
         <circle cx="140" cy="0" r="15" fill="#fff" stroke="#d53f8c" strokeWidth="2" />
         <text x="140" y="5" textAnchor="middle" style={fontStyle} fontSize="12">13</text>
      </g>
      
      <text x="125" y="110" textAnchor="middle" style={fontStyle} fontSize="14" fill="#2d3748">(Equivalentes en valor,</text>
      <text x="125" y="130" textAnchor="middle" style={fontStyle} fontSize="14" fill="#2d3748">pero diferente densidad)</text>
      
      <text x="125" y="200" textAnchor="middle" style={fontStyle} fontSize="16" fontWeight="bold" fill="#718096">Holografía</text>
      <text x="125" y="220" textAnchor="middle" style={fontStyle} fontSize="14" fill="#718096">"Equivalente"</text>
    </g>

  </svg>
);