import React, { useState, useEffect, useRef } from 'react';
import HeartGallery from './components/HeartGallery';
import { motion } from 'framer-motion';
import Balloon from './components/Balloon';
import ScratchModal from './components/ScratchModal';
import Celebration from './components/Celebration';
import Countdown from './components/Countdown';
import './App.css';

// Generate 24 local images
const IMAGES = Array.from({ length: 24 }, (_, i) =>
  `${import.meta.env.BASE_URL}images/image${i + 1}.jpg`
);

const WISHES = [
  "I don’t blame the camera-you’ve always been this cute😉",
  "Wishing you endless joy and laughter! 😄",
  "You make the world a better place! 🌍",
  "Here's to another year of amazing adventures! 🚀",
  "May all your dreams come true! 💫",
  "You are loved more than you know! ❤️",
  "Keep shining bright like a diamond! 💎",
  "Wishing you health, wealth, and happiness! 🍀",
  "You’re my favourite notification, even offline. 😉💌",
  "May this year bring you closer to your goals! 🎯",
  "Sending you big hugs and kisses! XOXO 😘",
  "You deserve all the best today and always! 🎁",
  "Stay beautiful, inside and out! 🌸",
  "I love you to the moon and back!",
  "May your heart be filled with love! 💖",
  "You light up every room you enter! 💡",
  "Wishing you a year full of surprises! 🎉",
  "You are one in a million! 🦄",
  "May your birthday be as sweet as you! 🎂",
  "Here's to making more beautiful memories! 📸",
  "You are my favorite person! 👫",
  "Wishing you peace and serenity! 🕊️",
  "May your day be filled with sunshine! ☀️",
  "Cheers to 24 years of awesomeness! 🥂 🌙"
];

const STICKER_EMOJIS = [
  '🎂', '🎈', '🎉', '🎀', '🧁', '🍰', '🍓', '🩷', '💝', '🎊', '🌸', '🦄'
];

const HEART_EMOJIS = [
  '💖', '💗', '💞', '💓', '💘', '💜', '💙', '💚', '🩷', '❤️'
];

import PhotoModal from './components/PhotoModal';

function App() {
  const [showCountdown, setShowCountdown] = useState(true);
  const [showEntry, setShowEntry] = useState(true);
  const [entryStickers] = useState(() => {
    const shuffled = [...STICKER_EMOJIS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  });
  const [entryHearts] = useState(() => {
    const shuffled = [...HEART_EMOJIS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
  });
  const [completedBalloons, setCompletedBalloons] = useState(new Set());
  const [currentBalloonId, setCurrentBalloonId] = useState(null);
  const [selectedPhotoId, setSelectedPhotoId] = useState(null); // For zooming
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const audioRef = useRef(null);
  const softAudioRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleBalloonClick = (id) => {
    if (completedBalloons.has(id)) return;
    setCurrentBalloonId(id);
    setIsModalOpen(true);

    if (!audioStarted) {
      const promises = [];

      if (audioRef.current) {
        promises.push(audioRef.current.play());
      }

      if (softAudioRef.current) {
        softAudioRef.current.volume = 0.25; // lower background volume
        promises.push(softAudioRef.current.play());
      }

      if (promises.length > 0) {
        Promise.all(promises)
          .then(() => setAudioStarted(true))
          .catch(() => {
            // Ignore play errors (e.g. browser autoplay restrictions)
          });
      }
    }
  };

  const handlePhotoClick = (id) => {
    setSelectedPhotoId(id);
  };

  const handleScratchComplete = () => {
    if (currentBalloonId !== null) {
      // Close modal after a short delay to let user see the revealed image
      // We update the completed balloons state AT THE SAME TIME as closing the modal
      // This allows Framer Motion's layoutId to animate the element from the modal to the gallery
      setTimeout(() => {
        setCompletedBalloons(prev => {
          const newSet = new Set(prev);
          newSet.add(currentBalloonId);
          return newSet;
        });
        setIsModalOpen(false);
        setCurrentBalloonId(null);
      }, 2500); // Increased delay to read the wish
    }
  };

  useEffect(() => {
    if (completedBalloons.size === 24) {
      setTimeout(() => setShowCelebration(true), 1000);
    }
  }, [completedBalloons]);

  if (showCountdown) {
    return <Countdown onComplete={() => setShowCountdown(false)} />;
  }

  if (showEntry) {
    return (
      <div className="entry-page">
        <div className="entry-card">
          <div className="entry-sticker">
            {entryStickers.map((emoji, index) => (
              <span key={index} className="entry-emoji">
                {emoji}
              </span>
            ))}
          </div>
          <p className="entry-text">
            Link undha kadha ani nokkeydamey naa emaina scam aithey em chesthav&apos; Buddhi ledha
          </p>
          <p className="entry-subtext">
            Sarley vacchav kada Kindha unna button nokku
          </p>
          <button
            className="entry-button"
            onClick={() => setShowEntry(false)}
          >
            Tell your Wish 🎉
          </button>
          <div className="entry-floating-hearts">
            {entryHearts.map((emoji, index) => (
              <span key={index}>{emoji}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Background Music */}
      <audio ref={audioRef}>
        <source src={`${import.meta.env.BASE_URL}bday-song.mp3/WhatsApp Audio 2025-11-26 at 20.12.32_049e3260.mp3`} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      <audio loop ref={softAudioRef}>
        <source src={`${import.meta.env.BASE_URL}bday-song.mp3/WhatsApp Audio 2025-11-26 at 20.22.10_56948871.mp3`} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* Header */}
      <header style={{
        textAlign: 'center',
        marginBottom: '40px',
        zIndex: 10,
        position: 'relative'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          color: '#831843',
          marginBottom: '10px',
          fontFamily: "'Outfit', sans-serif"
        }}>
          Happy 24th Birthday <span style={{ color: '#db2777' }}>❤️</span>
        </h1>
        <div className="glass-panel" style={{
          display: 'inline-block',
          padding: '10px 20px',
          borderRadius: '30px',
          fontSize: '1.2rem',
          color: '#be185d'
        }}>
          Photos revealed: {completedBalloons.size} / 24
        </div>

        Debug Button - Remove before production if desired
        <button
          onClick={() => setShowCelebration(true)}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            fontSize: '0.8rem',
            padding: '5px 10px',
            background: 'rgba(255,255,255,0.5)',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            opacity: 0.5
          }}
        >
          Test Celebration
        </button>
      </header>

      {/* Balloon Grid */}
      <div className="balloon-grid">
        {IMAGES.map((_, index) => (
          <Balloon
            key={index}
            id={index}
            isCompleted={completedBalloons.has(index)}
            onClick={() => handleBalloonClick(index)}
          />
        ))}
      </div>

      {/* Scratch Modal */}
      <ScratchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onComplete={handleScratchComplete}
        imageSrc={currentBalloonId !== null ? IMAGES[currentBalloonId] : ''}
        wish={currentBalloonId !== null ? WISHES[currentBalloonId] : ''}
        id={currentBalloonId}
      />

      {/* Photo Zoom Modal */}
      <PhotoModal
        isOpen={selectedPhotoId !== null}
        onClose={() => setSelectedPhotoId(null)}
        imageSrc={selectedPhotoId !== null ? IMAGES[selectedPhotoId] : ''}
        wish={selectedPhotoId !== null ? WISHES[selectedPhotoId] : ''}
      />

      {/* Heart Gallery showing completed photos */}
      <HeartGallery
        images={IMAGES}
        completedIds={completedBalloons}
        onPhotoClick={handlePhotoClick}
        isComplete={completedBalloons.size === 24}
      />

      {/* Celebration Overlay */}
      {showCelebration && (
        <Celebration
          width={windowSize.width}
          height={windowSize.height}
          images={IMAGES}
          onPhotoClick={handlePhotoClick}
        />
      )}
    </div>
  );
}

export default App;
