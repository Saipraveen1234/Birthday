import React from 'react';
import { motion } from 'framer-motion';

/**
 * HeartGallery displays the revealed photos in a heart shape.
 * It renders 24 fixed slots in a 4-6-6-6-2 layout.
 * Revealed photos fly into their corresponding slot.
 * When `isComplete` is true, a decorative heart-outline made of emojis
 * is shown softly around the outer edge of the collage.
 */
const HeartGallery = ({ images, completedIds, onPhotoClick, isComplete }) => {
    // We need 24 slots total
    const totalSlots = 24;
    const allSlots = Array.from({ length: totalSlots }, (_, i) => i);

    // Heart-shaped layout: rows with 4, 6, 6, 6, 2
    const layout = [4, 6, 6, 6, 2];
    const rows = [];
    let start = 0;
    layout.forEach((count) => {
        rows.push(allSlots.slice(start, start + count));
        start += count;
    });

    return (
        <div className="heart-gallery-wrapper">
            {isComplete && (
                <div className="heart-gallery-outline">
                    <span className="outline-heart outline-heart-1">💖</span>
                    <span className="outline-heart outline-heart-2">💗</span>
                    <span className="outline-heart outline-heart-3">💞</span>
                    <span className="outline-heart outline-heart-4">💓</span>
                    <span className="outline-heart outline-heart-5">💘</span>
                    <span className="outline-heart outline-heart-6">💝</span>
                    <span className="outline-heart outline-heart-7">💟</span>
                    <span className="outline-heart outline-heart-8">💜</span>
                </div>
            )}
            <div className="heart-gallery">
                {rows.map((rowSlots, rowIndex) => (
                    <div key={rowIndex} className="heart-row">
                        {rowSlots.map((slotIndex, imgIndex) => {
                        const isRevealed = completedIds.has(slotIndex);
                        const src = images[slotIndex];
                        const rotation = (slotIndex % 2 === 0 ? 1 : -1) * (Math.random() * 5 + 2);

                        // Add extra gap in the middle of the first row to create the heart shape
                        const isGapSlot = (rowIndex === 0 && imgIndex === 1);

                            return (
                                <div
                                    key={slotIndex}
                                    className={`heart-slot ${isGapSlot ? 'heart-gap' : ''}`}
                                    style={isGapSlot ? { marginRight: '60px' } : {}}
                                >
                                    {/* Placeholder Slot */}
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            border: '2px dashed #cbd5e1',
                                            borderRadius: '4px',
                                            opacity: isRevealed ? 0 : 0.5,
                                            transition: 'opacity 0.5s'
                                        }}
                                    />

                                    {/* Revealed Photo */}
                                    {isRevealed && (
                                        <motion.div
                                            layoutId={`photo-${slotIndex}`}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1, rotate: rotation }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 300,
                                                damping: 30
                                            }}
                                            whileHover={{ scale: 1.1, rotate: 0, zIndex: 100 }}
                                            onClick={() => onPhotoClick && onPhotoClick(slotIndex)}
                                            className="heart-slot-inner"
                                            style={{
                                                rotate: rotation,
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
                                                alt={`Memory ${slotIndex + 1}`}
                                                style={{
                                                    width: '100%',
                                                    aspectRatio: '3/4',
                                                    objectFit: 'cover',
                                                    filter: 'sepia(0.2)'
                                                }}
                                            />
                                        </motion.div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HeartGallery;
