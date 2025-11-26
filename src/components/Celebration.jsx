import React, { useState } from 'react';

import ReactConfetti from 'react-confetti';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import Cake from './Cake';

const Celebration = ({ width, height, images, onPhotoClick }) => {
    const [candleBlown, setCandleBlown] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    React.useEffect(() => {
        if (candleBlown) {
            setShowConfetti(true);

            // Firecrackers / Fireworks effect
            const duration = 5 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 3000 };

            const randomInRange = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                // Fire from left and right
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
            }, 250);

            const timer = setTimeout(() => {
                setShowConfetti(false);
            }, 5000);

            return () => {
                clearTimeout(timer);
                clearInterval(interval);
            };
        }
    }, [candleBlown]);
    // Heart-shaped layout: rows with 4, 6, 6, 6, 2 (total 24)
    const layout = [4, 6, 6, 6, 2];
    const rows = [];
    let start = 0;
    layout.forEach((count) => {
        rows.push(images.slice(start, start + count));
        start += count;
    });

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="celebration-container"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 2000,
                background: 'linear-gradient(to bottom, #fdf2f8, #fbcfe8)',
                overflowY: 'auto',
                overflowX: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '40px 0'
            }}
        >
            <ReactConfetti
                width={width}
                height={height}
                numberOfPieces={candleBlown ? 1000 : 200}
                recycle={showConfetti}
                gravity={candleBlown ? 0.2 : 0.1}
            />

            <motion.div
                initial={{ scale: 0.5, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.5, type: 'spring' }}
                style={{ textAlign: 'center', marginBottom: '60px', zIndex: 10, padding: '0 20px' }}
            >
                <h1 className="celebration-title">
                    Happy 24th Birthday! ❤️
                </h1>
                <p className="celebration-text">
                    Every balloon was a piece of you, every photo is my favourite version of you.
                </p>
            </motion.div>

            {/* Heart gallery */}
            <div className="heart-gallery">
                {rows.map((rowImages, rowIndex) => (
                    <div key={rowIndex} className="heart-row">
                        {rowImages.map((src, imgIndex) => {
                            const rotation = Math.random() * 10 - 5;
                            const delay = rowIndex * 0.5 + imgIndex * 0.1;

                            // Calculate actual index for onPhotoClick
                            let globalIndex = 0;
                            for (let i = 0; i < rowIndex; i++) {
                                globalIndex += layout[i];
                            }
                            globalIndex += imgIndex;

                            // Add extra gap in the middle of the first row
                            const isGapSlot = (rowIndex === 0 && imgIndex === 1);

                            return (
                                <motion.div
                                    key={imgIndex}
                                    initial={{ opacity: 0, y: 50, rotate: rotation }}
                                    animate={{ opacity: 1, y: 0, rotate: rotation }}
                                    transition={{ delay: 2 + delay, type: 'spring', stiffness: 50 }}
                                    whileHover={{ scale: 1.1, rotate: 0, zIndex: 100 }}
                                    onClick={() => onPhotoClick && onPhotoClick(globalIndex)}
                                    className={`heart-slot ${isGapSlot ? 'heart-gap' : ''}`}
                                    style={isGapSlot ? { marginRight: '60px' } : {}}
                                >
                                    <div
                                        className={`heart-slot-inner ${isGapSlot ? 'heart-gap' : ''}`}
                                        style={{
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {/* Clip */}
                                        <div
                                            style={{
                                                position: 'absolute',
                                                top: '-10px',
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                width: '6px',
                                                height: '20px',
                                                background: 'linear-gradient(to bottom, #e2e8f0, #94a3b8)',
                                                borderRadius: '4px',
                                                zIndex: 2,
                                                boxShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                                            }}
                                        />
                                        <img
                                            src={src}
                                            alt="Memory"
                                            style={{
                                                width: '100%',
                                                aspectRatio: '3/4',
                                                objectFit: 'cover',
                                                filter: 'sepia(0.2)'
                                            }}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                ))}
            </div>

            {/* Cake and Wish */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4, duration: 1 }}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginTop: '20px',
                    marginBottom: '60px'
                }}
            >
                <Cake onBlow={() => setCandleBlown(true)} />

                <p style={{
                    fontSize: '1.8rem',
                    color: '#be185d',
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 'bold',
                    marginTop: '20px',
                    textAlign: 'center',
                    padding: '0 20px',
                    textShadow: '1px 1px 2px rgba(255,255,255,0.8)'
                }}>
                    Hppy Hppier Hppiest Birthday ❤🍰
                </p>
                {!candleBlown && (
                    <p style={{
                        fontSize: '1.2rem',
                        color: '#db2777',
                        fontFamily: "'Outfit', sans-serif",
                        marginTop: '10px'
                    }}>
                        (Blow out the candle!)
                    </p>
                )}

                {candleBlown && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        style={{
                            marginTop: '30px',
                            padding: '20px',
                            background: 'rgba(255,255,255,0.9)',
                            borderRadius: '20px',
                            boxShadow: '0 10px 30px rgba(225, 29, 72, 0.2)',
                            backdropFilter: 'blur(10px)',
                            border: '2px solid #fbcfe8'
                        }}
                    >
                        <p style={{
                            fontSize: '1.5rem',
                            color: '#e11d48',
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 'bold',
                            margin: 0
                        }}>
                            May all your wishes come true! ✨
                        </p>
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
};

export default Celebration;
