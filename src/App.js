import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Confetti from 'react-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPause, FaGift, FaHeart, FaStar, FaTimes } from 'react-icons/fa';
import birthdayMusic from './assets/audio/birthday-music.mp3';
import flower from './assets/images/gift1.gif'
import image1 from './assets/images/images.jpeg'
import image2 from './assets/images/image2.avif'
import image3 from './assets/images/images3.jpeg'
import teddy from './assets/images/teddy.gif'
import diamond from './assets/images/diamond-6701_128.gif'
import honey from './assets/images/IMG-20250811-WA0126.jpg'





// Birthday quotes for rotation
const birthdayQuotes = [
  "One Good Friend Like our Boss Honey , Could get you away from Agony",
  "Lets Decorate the entire City or atleast A colony its a Birthday Of Our Dearest Honey",
  "One assuming gorgeous , others saying you're matchless , How beautifully Crafting an Irony , Thats why You're the best Our Honey",
  "syncing in a way just like a soothing Harmony , As sweet as a voice of Our Love Honey",
  "Misl Un k Na , Doosri Koyi Bani , Roop mastana Or Zulf bhi Ghani , Yun Hi hai har koi dewaana bus unka , Lajawab hain wo or Naam hai Honey."
];


function App() {
  // State variables
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [confetti, setConfetti] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [stars, setStars] = useState([]);
  const [enlargedImage, setEnlargedImage] = useState(null);
  const [showHero, setShowHero] = useState(true);
  const [giftBoxes, setGiftBoxes] = useState([]);
  const [balloons, setBalloons] = useState([]);
  const [interactiveStars, setInteractiveStars] = useState([]);
  const audioRef = useRef(null);

  // Handle window resize for confetti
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

  // Auto-rotate birthday quotes
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % birthdayQuotes.length);
    }, 5000); // Change quote every 5 seconds

    return () => clearInterval(quoteInterval);
  }, []);

  // Auto-play confetti on page load
  useEffect(() => {
    setConfetti(true);
    const timer = setTimeout(() => {
      setConfetti(false);
    }, 5000); // Stop confetti after 5 seconds
return () => clearTimeout(timer);
}, []);

// Special confetti effect on page load
useEffect(() => {
  // Trigger special confetti effect
  const timer = setTimeout(() => {
    // Create extra hearts
    for (let i = 0; i < 20; i++) {
      setTimeout(() => createHeart(), i * 150);
    }
    // Create extra stars
    for (let i = 0; i < 10; i++) {
      setTimeout(() => createStar(), i * 200);
    }
  }, 1000);
  
  return () => clearTimeout(timer);
}, []);




  // Create floating hearts
  const createHeart = () => {
    const newHeart = {
      id: Date.now(),
      x: Math.random() * window.innerWidth,
      y: window.innerHeight,
      size: Math.random() * 20 + 10,
    };
    setHearts(prev => [...prev, newHeart]);
    
    // Remove heart after animation
    setTimeout(() => {
      setHearts(prev => prev.filter(heart => heart.id !== newHeart.id));
    }, 4000);
  };

  // Create shooting stars
  const createStar = () => {
    const newStar = {
      id: Date.now(),
      x: Math.random() * window.innerWidth,
      y: 0,
      size: Math.random() * 5 + 2,
    };
    setStars(prev => [...prev, newStar]);
    
    // Remove star after animation
    setTimeout(() => {
      setStars(prev => prev.filter(star => star.id !== newStar.id));
    }, 2000);
  };

  // Create hearts periodically
  useEffect(() => {
    const heartInterval = setInterval(() => {
      createHeart();
    }, 800);
    
    return () => clearInterval(heartInterval);
  }, []);

  // Create stars periodically
  useEffect(() => {
    const starInterval = setInterval(() => {
      createStar();
    }, 3000);
    
    return () => clearInterval(starInterval);
  }, []);
  
  // Create gift boxes periodically
  useEffect(() => {
    const giftInterval = setInterval(() => {
      createGiftBox();
    }, 5000);
    
    return () => clearInterval(giftInterval);
  }, []);
  
  // Create balloons periodically
  useEffect(() => {
    const balloonInterval = setInterval(() => {
      createBalloon();
    }, 3000);
    
    return () => clearInterval(balloonInterval);
  }, []);

  // Handle audio play/pause
  const toggleAudio = () => {
    if (isPlaying) {
      // Pause audio
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      // Play audio
      if (audioRef.current) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(true);
    }
  };

  // Trigger extra confetti
  const triggerConfetti = () => {
    setConfetti(true);
    // Create additional hearts when triggering confetti
    for (let i = 0; i < 10; i++) {
      setTimeout(() => createHeart(), i * 100);
    }
    const timer = setTimeout(() => {
      setConfetti(false);
    }, 3000); // Stop confetti after 3 seconds

    return () => clearTimeout(timer);
  };

  // Handle image click to enlarge
  const handleImageClick = (imageSrc, alt) => {
    setEnlargedImage({ src: imageSrc, alt });
  };

  // Close enlarged image
  const closeEnlargedImage = () => {
    setEnlargedImage(null);
  };

  // Close hero section
  const closeHero = () => {
    setShowHero(false);
  };

  
  // Create gift boxes
  const createGiftBox = () => {
    const newGiftBox = {
      id: Date.now(),
      x: Math.random() * window.innerWidth,
      y: -50,
      size: Math.random() * 30 + 20,
      rotation: Math.random() * 360,
    };
    setGiftBoxes(prev => [...prev, newGiftBox]);
    
    // Remove gift box after animation
    setTimeout(() => {
      setGiftBoxes(prev => prev.filter(box => box.id !== newGiftBox.id));
    }, 5000);
  };
  
  // Create balloons for popping
  const createBalloon = () => {
    const newBalloon = {
      id: Date.now(),
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 50,
      size: Math.random() * 30 + 20,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
    };
    setBalloons(prev => [...prev, newBalloon]);
    
    // Remove balloon after animation
    setTimeout(() => {
      setBalloons(prev => prev.filter(balloon => balloon.id !== newBalloon.id));
    }, 8000);
  };
  
  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "HAPPY BIRTHDAY";
    if (hour < 18) return "HAPPY BIRTHDAY";
    return "HAPPY BIRTHDAY";
  };
  
  
  // Handle balloon pop
  const handleBalloonPop = (id) => {
    // Remove the balloon
    setBalloons(prev => prev.filter(balloon => balloon.id !== id));
    // Create a heart when balloon is popped
    createHeart();
  };

  // Create interactive star
  const createInteractiveStar = (x, y) => {
    const newStar = {
      id: Date.now() + Math.random(),
      x,
      y,
      size: Math.random() * 30 + 20,
    };
    setInteractiveStars(prev => [...prev, newStar]);
    
    // Remove star after animation
    setTimeout(() => {
      setInteractiveStars(prev => prev.filter(star => star.id !== newStar.id));
    }, 2000);
  };

  // Handle click anywhere to create interactive star
  const handleScreenClick = (e) => {
    // Only create stars if not clicking on interactive elements
    if (!e.target.closest('button, .birthday-image')) {
      createInteractiveStar(e.clientX, e.clientY);
    }
  };

  return (
    <div className="App" onClick={handleScreenClick}>
      {/* Background audio element */}
      <audio ref={audioRef} loop>
        <source src={birthdayMusic} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* Confetti effect */}
      {confetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={true}
          numberOfPieces={500}
        />
      )}

      {/* Floating hearts */}
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          className="heart"
          initial={{ x: heart.x, y: heart.y, opacity: 1, scale: 0 }}
          animate={{ 
            y: heart.y - 300,
            x: heart.x + Math.random() * 100 - 50,
            opacity: 0,
            scale: 1.5
          }}
          transition={{ duration: 4 }}
          style={{ fontSize: `${heart.size}px` }}
        >
          ❤️
        </motion.div>
      ))}
      
      {/* Floating gift boxes */}
      {giftBoxes.map(box => (
        <motion.div
          key={box.id}
          className="gift-box"
          initial={{ x: box.x, y: box.y, opacity: 1, rotate: box.rotation }}
          animate={{
            y: window.innerHeight + 100,
            x: box.x + Math.random() * 100 - 50,
            rotate: box.rotation + 360,
          }}
          transition={{ duration: 5, ease: "easeInOut" }}
          style={{ fontSize: `${box.size}px` }}
        >
          🎁
        </motion.div>
      ))}
      
      {/* Interactive balloons */}
      {balloons.map(balloon => (
        <motion.div
          key={balloon.id}
          className="interactive-balloon"
          initial={{ x: balloon.x, y: balloon.y, opacity: 1 }}
          animate={{
            y: balloon.y - window.innerHeight - 100,
            x: balloon.x + Math.random() * 50 - 25,
          }}
          transition={{ duration: 8 }}
          style={{
            fontSize: `${balloon.size}px`,
            color: balloon.color,
            cursor: 'pointer'
          }}
          onClick={() => handleBalloonPop(balloon.id)}
        >
          🎈
        </motion.div>
      ))}

      {/* Shooting stars */}
      {stars.map(star => (
        <motion.div
          key={star.id}
          className="star"
          initial={{ x: star.x, y: star.y, opacity: 1 }}
          animate={{ 
            x: star.x - 300,
            y: star.y + 300,
            opacity: 0
          }}
          transition={{ duration: 2 }}
          style={{ fontSize: `${star.size}px` }}
        >
          ⭐
        </motion.div>
      ))}

      {/* Rising balloons animation */}
      <div className="balloons-container">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="balloon"
            animate={{
              y: [-100, windowSize.height + 100],
              x: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
          >
            🎈
          </motion.div>
        ))}
      </div>
      
      {/* Interactive stars */}
      {interactiveStars.map(star => (
        <motion.div
          key={star.id}
          className="interactive-star"
          initial={{ x: star.x, y: star.y, opacity: 1, scale: 0 }}
          animate={{
            y: star.y - 100,
            x: star.x + Math.random() * 100 - 50,
            opacity: 0,
            scale: 2
          }}
          transition={{ duration: 2 }}
          style={{ fontSize: `${star.size}px` }}
        >
          ⭐
        </motion.div>
      ))}

      {/* Hero section for Honey */}
      <AnimatePresence>
        {showHero && (
          <motion.div 
            className="hero-section"
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.5 }}
          >
            <div className="hero-content">
              <motion.img
                src={honey}
                alt="Honey"
                className="hero-image"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleImageClick("/assets/images/honey.png", "HONEY")}
              />
              <motion.h2
                className="hero-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                HAPPY BIRTHDAY HONEY!
              </motion.h2>
              <motion.p
                className="hero-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Wishing you the most wonderful day filled with joy and happiness!
              </motion.p>
              <motion.button
                className="hero-close"
                onClick={closeHero}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <FaTimes /> Close
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="content">
        {/* Animated headline */}
        <motion.h1
          className="birthday-headline"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {getGreeting()}, <span className="name">HONEY</span>!
        </motion.h1>
        <motion.h2
          className="birthday-subheading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          ON BEHALF OF ALL FAMILY MEMBERS <br/>
          FROM HAROON!
        </motion.h2>

        {/* Sparkling effect */}
        <div className="sparkles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="sparkle"
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>

        {/* Gift images */}
        <div className="images-container">
          <motion.img
            src={image1}
            alt="Gifts"
            className="birthday-image"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            onClick={() => handleImageClick(flower, "A FLOWER FOR A ROSE")}
          />
          <motion.img
            src={image2}
            alt="Gifts"
            className="birthday-image"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: [0, -5, 0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            onClick={() => handleImageClick(teddy, "A TEDDY FOR A CUTIE")}
          />
          <motion.img
            src={image3}
            alt="Gifts"
            className="birthday-image"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            onClick={() => handleImageClick(diamond, "A DIAMOND FOR A GEM")}
          />
        </div>

        {/* Rotating birthday quote */}
        <motion.div
          className="quote-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="birthday-quote">
            "{birthdayQuotes[currentQuote]}"
          </p>
        </motion.div>


        {/* Extra confetti button */}
        <motion.button
          className="confetti-button"
          onClick={triggerConfetti}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <FaGift /> Extra Celebration!
        </motion.button>

        {/* Audio control button */}
        <motion.button
          className="audio-button"
          onClick={toggleAudio}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {isPlaying ? <><FaPause /> Pause Music</> : <><FaPlay /> Play Music</>}
        </motion.button>

        {/* Special message */}
        <motion.div 
          className="special-message"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <FaHeart className="heart-icon" />
          <p>Wishing you the most amazing birthday filled with joy, love, and laughter!</p>
          <FaStar className="star-icon" />
        </motion.div>
        
        {/* Beautiful wishes section */}
        <motion.div
          className="beautiful-wishes-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
        >
          <h2>Special Wishes for Honey</h2>
          <div className="wishes-container" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <motion.div
              className="wish-card special"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <FaHeart className="wish-icon" />
              <p>You are the most amazing person in the world!</p>
            </motion.div>
            <motion.div
              className="wish-card special"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <FaStar className="wish-icon" />
              <p>Your smile brightens up my entire day!</p>
            </motion.div>
            <motion.div
              className="wish-card special"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <FaGift className="wish-icon" />
              <p>May all your dreams come true!</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Enlarged image modal */}
      <AnimatePresence>
        {enlargedImage && (
          <motion.div 
            className="image-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnlargedImage}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={enlargedImage.src} alt={enlargedImage.alt} className="enlarged-image" />
              <button className="modal-close" onClick={closeEnlargedImage}>
                <FaTimes />
              </button>
              <p className="modal-caption">{enlargedImage.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;


