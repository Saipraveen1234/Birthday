import React from 'react';
import { motion } from 'framer-motion';

const Balloon = ({ id, isCompleted, onClick }) => {
  // Random float animation params
  const yOffset = Math.random() * 20 - 10;
  const duration = Math.random() * 2 + 3;
  const delay = Math.random() * 2;

  return (
    <motion.div
      className="balloon"
      animate={{
        y: [0, yOffset, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay
      }}
      onClick={onClick}
      whileHover={{
        scale: 1.15,
        rotate: [0, -5, 5, -5, 0],
        transition: {
          rotate: {
            repeat: Infinity,
            duration: 0.5,
            ease: "easeInOut"
          }
        }
      }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Balloon Shape */}
      <svg
        viewBox="0 0 100 120"
        style={{
          width: '100%',
          height: '100%',
          filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.1))'
        }}
      >
        {/* String */}
        <path
          d="M50 85 Q 50 110 55 120"
          stroke="#cbd5e1"
          strokeWidth="2"
          fill="none"
        />

        <defs>
          <radialGradient id="balloonGradient" cx="30%" cy="30%" r="70%" fx="30%" fy="30%">
            <stop offset="0%" stopColor={isCompleted ? "#fce7f3" : "#f472b6"} />
            <stop offset="100%" stopColor={isCompleted ? "#fbcfe8" : "#db2777"} />
          </radialGradient>
        </defs>

        {/* Balloon Body */}
        <path
          d="M50 85 C 20 85 10 50 10 35 C 10 15 25 0 50 0 C 75 0 90 15 90 35 C 90 50 80 85 50 85 Z"
          fill="url(#balloonGradient)"
          style={{ transition: 'fill 0.5s ease' }}
        />

        {/* Shine */}
        <ellipse cx="35" cy="25" rx="10" ry="5" fill="rgba(255,255,255,0.3)" transform="rotate(-45 35 25)" />
      </svg>

      {/* Number or Checkmark */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: isCompleted ? '#831843' : 'white',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        fontFamily: "'Outfit', sans-serif"
      }}>
        {isCompleted ? '✓' : id + 1}
      </div>
    </motion.div>
  );
};

export default Balloon;
