import { motion } from 'framer-motion';

export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated SVG shapes */}
      <svg className="absolute top-0 left-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Animated circles */}
        <motion.circle
          cx="10%"
          cy="20%"
          r="100"
          fill="url(#grad1)"
          animate={{
            cx: ["10%", "15%", "10%"],
            cy: ["20%", "25%", "20%"],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.circle
          cx="85%"
          cy="70%"
          r="150"
          fill="url(#grad2)"
          animate={{
            cx: ["85%", "80%", "85%"],
            cy: ["70%", "75%", "70%"],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Grid lines */}
        <g stroke="#3b82f6" strokeOpacity="0.05" strokeWidth="1">
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={`${i * 5}%`} y1="0" x2={`${i * 5}%`} y2="100%" />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={`${i * 5}%`} x2="100%" y2={`${i * 5}%`} />
          ))}
        </g>
      </svg>
      
      {/* 3D floating elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 perspective-1000"
        animate={{ rotateX: 360, rotateY: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg transform-style-3d border border-blue-500/30" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-32 right-20 w-16 h-16"
        animate={{ 
          y: [-10, 10, -10],
          rotateZ: [0, 180, 360]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full border border-red-500/30" />
      </motion.div>
      
      <motion.div
        className="absolute top-1/2 left-1/4 w-32 h-32"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <motion.polygon
            points="50,10 90,90 10,90"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1"
            strokeOpacity="0.2"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </motion.div>
      
      {/* Morphing blob */}
      <motion.div
        className="absolute top-1/3 right-1/4 w-40 h-40 bg-gradient-to-br from-blue-600/10 to-purple-600/10 animate-morph"
      />
    </div>
  );
};
