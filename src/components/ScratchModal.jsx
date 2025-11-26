import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScratchModal = ({ isOpen, onClose, onComplete, imageSrc, wish, id }) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isScratching, setIsScratching] = useState(false);
    const [isCanvasReady, setIsCanvasReady] = useState(false);

    useEffect(() => {
        if (isOpen && canvasRef.current && containerRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            const container = containerRef.current;

            const initCanvas = () => {
                if (container.offsetWidth === 0) return; // Wait for layout

                canvas.width = container.offsetWidth;
                canvas.height = container.offsetHeight;

                // Fill with gray overlay
                ctx.fillStyle = '#cbd5e1'; // Slate-300
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Add text instruction
                ctx.font = 'bold 20px Inter';
                ctx.fillStyle = '#64748b';
                ctx.textAlign = 'center';
                ctx.fillText('Scratch me!', canvas.width / 2, canvas.height / 2);

                setIsCanvasReady(true);
            };

            // Initialize immediately
            initCanvas();

            // Also observe resize to handle animation frames where width might be 0 initially
            const resizeObserver = new ResizeObserver(() => {
                if (!isCanvasReady) initCanvas();
            });
            resizeObserver.observe(container);

            setIsRevealed(false);

            return () => resizeObserver.disconnect();
        } else {
            setIsCanvasReady(false);
        }
    }, [isOpen]);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Prevent touch move on body to stop overscroll behavior on mobile
            const preventDefault = (e) => e.preventDefault();
            document.body.addEventListener('touchmove', preventDefault, { passive: false });
            return () => {
                document.body.style.overflow = 'unset';
                document.body.removeEventListener('touchmove', preventDefault);
            };
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const getMousePos = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const scratch = (e) => {
        // Prevent default to stop scrolling
        if (e.cancelable) e.preventDefault();

        if (!isScratching || isRevealed) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const { x, y } = getMousePos(e);

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, 2 * Math.PI);
        ctx.fill();

        checkCompletion();
    };

    const checkCompletion = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentPixels = 0;

        // Check every 4th pixel to save performance
        for (let i = 0; i < pixels.length; i += 4 * 4) {
            if (pixels[i + 3] === 0) {
                transparentPixels++;
            }
        }

        const totalPixels = pixels.length / (4 * 4);
        const percentage = (transparentPixels / totalPixels) * 100;

        if (percentage > 45) {
            setIsRevealed(true);
            onComplete();
        }
    };

    const handleMouseDown = (e) => {
        if (e.cancelable) e.preventDefault();
        setIsScratching(true);
    };
    const handleMouseUp = (e) => {
        if (e.cancelable) e.preventDefault();
        setIsScratching(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(5px)',
                        zIndex: 1000
                    }}
                >
                    <motion.div
                        layoutId={`photo-${id}`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="glass-panel relative w-full max-w-md aspect-[3/4] overflow-hidden flex flex-col items-center justify-center"
                        style={{
                            width: '90%',
                            maxWidth: '400px',
                            aspectRatio: '3/4',
                            backgroundColor: 'white',
                            borderRadius: '20px',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
                        }}
                    >
                        {/* Close Button */}
                        {!isRevealed && (
                            <button
                                onClick={onClose}
                                style={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    zIndex: 20,
                                    background: 'rgba(255,255,255,0.8)',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '30px',
                                    height: '30px',
                                    cursor: 'pointer',
                                    fontSize: '18px'
                                }}
                            >
                                ✕
                            </button>
                        )}

                        <div
                            ref={containerRef}
                            style={{
                                position: 'relative',
                                width: '100%',
                                height: '100%',
                                background: '#cbd5e1' // Fallback background color matching scratch card
                            }}
                        >
                            {/* Underlying Image */}
                            <img
                                src={imageSrc}
                                alt="Birthday Memory"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    opacity: isCanvasReady ? 1 : 0, // Keep hidden until canvas is ready
                                    transition: 'opacity 0.2s'
                                }}
                            />

                            {/* Loading State / Initial Cover */}
                            {!isCanvasReady && (
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    backgroundColor: '#cbd5e1',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 5
                                }}>
                                    <span style={{ color: '#64748b', fontWeight: 'bold' }}>Loading...</span>
                                </div>
                            )}

                            {/* Scratch Layer */}
                            <canvas
                                ref={canvasRef}
                                onMouseDown={handleMouseDown}
                                onMouseUp={handleMouseUp}
                                onMouseMove={scratch}
                                onTouchStart={handleMouseDown}
                                onTouchEnd={handleMouseUp}
                                onTouchMove={scratch}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    cursor: 'pointer',
                                    opacity: isRevealed ? 0 : 1,
                                    transition: 'opacity 0.5s ease',
                                    pointerEvents: isRevealed ? 'none' : 'auto',
                                    zIndex: 2
                                }}
                            />
                        </div>

                        {isRevealed && (
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                style={{
                                    position: 'absolute',
                                    bottom: '0',
                                    left: 0,
                                    right: 0,
                                    background: 'rgba(255, 255, 255, 0.9)',
                                    padding: '20px',
                                    textAlign: 'center',
                                    backdropFilter: 'blur(5px)',
                                    borderTop: '1px solid rgba(255,255,255,0.5)',
                                    zIndex: 10
                                }}
                            >
                                <p style={{
                                    fontSize: '1.2rem',
                                    color: '#be185d',
                                    marginBottom: '15px',
                                    fontFamily: "'Outfit', sans-serif",
                                    fontWeight: '600'
                                }}>
                                    {wish}
                                </p>
                                <button
                                    className="btn"
                                    onClick={onClose}
                                    style={{
                                        background: '#db2777',
                                        color: 'white',
                                        padding: '10px 25px',
                                        fontSize: '16px',
                                        border: 'none',
                                        borderRadius: '20px',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 6px rgba(219, 39, 119, 0.3)'
                                    }}
                                >
                                    Collect ❤️
                                </button>
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ScratchModal;
