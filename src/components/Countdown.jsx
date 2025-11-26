import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = ({ onComplete }) => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    function calculateTimeLeft() {
        // ---------------------------------------------------------
        // IMPORTANT: Set your target date here!
        // Format: YYYY-MM-DDTHH:mm:ss
        // Example: "2025-11-27T00:00:00" for Nov 27th Midnight
        // ---------------------------------------------------------
        const TARGET_DATE = "2025-11-27T00:00:00";

        // Get current time in UK (London)
        const now = new Date();
        const ukTimeStr = now.toLocaleString("en-US", { timeZone: "Europe/London" });
        const ukNow = new Date(ukTimeStr);

        // Target time (Assuming the date string is already in local time context, 
        // but we want to compare it as if it's UK time vs UK time)
        const target = new Date(TARGET_DATE);

        const difference = target - ukNow;

        if (difference <= 0) {
            return { hours: 0, minutes: 0, seconds: 0, completed: true };
        }

        return {
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
            completed: false
        };
    }

    useEffect(() => {
        const timer = setInterval(() => {
            const left = calculateTimeLeft();
            setTimeLeft(left);
            if (left.completed) {
                clearInterval(timer);
                onComplete();
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="countdown-container" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, #fdf2f8, #fbcfe8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            fontFamily: "'Outfit', sans-serif"
        }}>
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ textAlign: 'center' }}
            >
                <h1 style={{ color: '#831843', marginBottom: '20px', fontSize: '2rem' }}>
                    Coming Soon...
                </h1>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <TimeBox value={timeLeft.hours} label="Hours" />
                    <TimeBox value={timeLeft.minutes} label="Mins" />
                    <TimeBox value={timeLeft.seconds} label="Secs" />
                </div>

                <p style={{ marginTop: '30px', color: '#db2777' }}>
                    Open this link exactly at 12:00 AM
                </p>
            </motion.div>
        </div>
    );
};

const TimeBox = ({ value, label }) => (
    <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        minWidth: '80px'
    }}>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#be185d' }}>
            {String(value).padStart(2, '0')}
        </div>
        <div style={{ color: '#64748b', fontSize: '0.9rem' }}>{label}</div>
    </div>
);

export default Countdown;
