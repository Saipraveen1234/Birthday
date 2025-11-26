import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PhotoModal = ({ isOpen, onClose, imageSrc, wish }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        backdropFilter: 'blur(8px)',
                        zIndex: 3000 // Higher than everything else
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the content
                        style={{
                            position: 'relative',
                            maxWidth: '90%',
                            maxHeight: '90vh',
                            backgroundColor: 'white',
                            padding: '20px',
                            borderRadius: '20px',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}
                    >
                        <button
                            onClick={onClose}
                            style={{
                                position: 'absolute',
                                top: '-15px',
                                right: '-15px',
                                background: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                cursor: 'pointer',
                                fontSize: '20px',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#be185d'
                            }}
                        >
                            ✕
                        </button>

                        <img
                            src={imageSrc}
                            alt="Birthday Memory"
                            style={{
                                maxWidth: '100%',
                                maxHeight: '70vh',
                                objectFit: 'contain',
                                borderRadius: '10px',
                                marginBottom: '20px'
                            }}
                        />

                        <p style={{
                            fontSize: '1.5rem',
                            color: '#be185d',
                            textAlign: 'center',
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: '600',
                            margin: 0,
                            maxWidth: '600px'
                        }}>
                            {wish}
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PhotoModal;
