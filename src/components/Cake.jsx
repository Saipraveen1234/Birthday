import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Cake = ({ onBlow }) => {
    const [isBlown, setIsBlown] = useState(false);

    const handleBlow = () => {
        setIsBlown(true);
        if (onBlow) onBlow();
    };

    return (
        <div
            className="cake-container"
            onClick={handleBlow}
            style={{
                position: 'relative',
                width: '200px',
                height: '200px',
                marginTop: '50px',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-end'
            }}
        >
            {/* Instruction Tooltip */}
            {!isBlown && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                    style={{
                        position: 'absolute',
                        top: '-40px',
                        background: 'white',
                        padding: '5px 10px',
                        borderRadius: '10px',
                        fontSize: '0.9rem',
                        color: '#db2777',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                        whiteSpace: 'nowrap'
                    }}
                >
                    Make a wish & click to blow! 🕯️
                </motion.div>
            )}

            <svg width="200" height="200" viewBox="0 0 200 200">
                {/* Plate */}
                <ellipse cx="100" cy="170" rx="80" ry="20" fill="#e2e8f0" />
                <ellipse cx="100" cy="165" rx="70" ry="15" fill="#f1f5f9" />

                {/* Cake Base */}
                <path d="M40 110 L40 150 Q100 180 160 150 L160 110" fill="#fbcfe8" />
                <ellipse cx="100" cy="110" rx="60" ry="20" fill="#f9a8d4" />
                <ellipse cx="100" cy="150" rx="60" ry="20" fill="#fbcfe8" />

                {/* Frosting Drips */}
                <path d="M40 110 Q50 125 60 110 T80 110 T100 110 T120 110 T140 110 T160 110" fill="#f9a8d4" stroke="#f9a8d4" strokeWidth="2" />

                {/* Top Layer */}
                <path d="M50 70 L50 110 Q100 130 150 110 L150 70" fill="#f472b6" />
                <ellipse cx="100" cy="70" rx="50" ry="15" fill="#ec4899" />
                <ellipse cx="100" cy="110" rx="50" ry="15" fill="#f472b6" />

                {/* Candle */}
                <rect x="95" y="40" width="10" height="35" fill="#fef08a" />
                <rect x="95" y="40" width="10" height="5" fill="#fde047" /> {/* Stripe */}
                <rect x="95" y="50" width="10" height="5" fill="#fde047" /> {/* Stripe */}
                <rect x="95" y="60" width="10" height="5" fill="#fde047" /> {/* Stripe */}

                {/* Flame */}
                {!isBlown && (
                    <motion.g
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [-2, 2, -2]
                        }}
                        transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{ originX: "100px", originY: "40px" }}
                    >
                        <path d="M100 40 Q105 30 100 15 Q95 30 100 40" fill="#fbbf24" />
                        <path d="M100 35 Q102 30 100 20 Q98 30 100 35" fill="#f59e0b" />
                    </motion.g>
                )}

                {/* Smoke when blown */}
                {isBlown && (
                    <motion.path
                        d="M100 40 Q90 30 100 20 Q110 10 100 0"
                        stroke="#94a3b8"
                        strokeWidth="2"
                        fill="none"
                        initial={{ opacity: 1, pathLength: 0 }}
                        animate={{ opacity: 0, pathLength: 1, y: -20 }}
                        transition={{ duration: 2 }}
                    />
                )}
            </svg>
        </div>
    );
};

export default Cake;
