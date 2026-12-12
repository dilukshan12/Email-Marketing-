import BrandMark from './BrandMark';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useMemo } from 'react';
import { Mail, Bell, Send, Inbox, Star, Heart } from 'lucide-react';

// Orbiting icons configuration
const orbitingItems = [
  { Icon: Mail, angle: 0, radius: 280, speed: 1, size: 24, hasNotification: false },
  { Icon: Bell, angle: 60, radius: 260, speed: -0.8, size: 20, hasNotification: true, notificationCount: 3 },
  { Icon: Send, angle: 120, radius: 300, speed: 1.2, size: 22, hasNotification: false },
  { Icon: Inbox, angle: 180, radius: 250, speed: -1, size: 20, hasNotification: true, notificationCount: 12 },
  { Icon: Star, angle: 240, radius: 290, speed: 0.9, size: 18, hasNotification: false },
  { Icon: Heart, angle: 300, radius: 270, speed: -1.1, size: 20, hasNotification: true, notificationCount: 5 },
];

// Generate particles with random properties
const generateParticles = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: Math.random() * 360,
    distance: 150 + Math.random() * 250,
    size: 4 + Math.random() * 12,
    rotation: Math.random() * 720 - 360,
    delay: Math.random() * 0.3,
    color: [
      'hsl(192, 91%, 50%)',
      'hsl(210, 100%, 60%)',
      'hsl(180, 80%, 45%)',
      'hsl(192, 91%, 70%)',
      'hsl(220, 90%, 65%)',
      'hsl(160, 70%, 50%)',
    ][Math.floor(Math.random() * 6)],
    shape: Math.floor(Math.random() * 3),
  }));
};

const EnvelopeReveal = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const particles = useMemo(() => generateParticles(40), []);

  const flapRotate = useTransform(scrollYProgress, [0, 0.3], [0, -180]);
  const flapZ = useTransform(scrollYProgress, [0, 0.15, 0.3], [10, 10, -1]);
  
  const particleProgress = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const particleOpacity = useTransform(scrollYProgress, [0.2, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  
  const letterY = useTransform(scrollYProgress, [0.2, 0.5], [100, -50]);
  const letterScale = useTransform(scrollYProgress, [0.2, 0.5, 0.7], [0.8, 1, 1.05]);
  const letterOpacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  
  const envelopeOpacity = useTransform(scrollYProgress, [0.5, 0.7], [1, 0]);
  const envelopeScale = useTransform(scrollYProgress, [0.5, 0.7], [1, 0.8]);
  
  const titleOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.55, 0.7], [40, 0]);
  
  const subtitleOpacity = useTransform(scrollYProgress, [0.65, 0.8], [0, 1]);
  const subtitleY = useTransform(scrollYProgress, [0.65, 0.8], [30, 0]);
  
  const finalLetterY = useTransform(scrollYProgress, [0.7, 0.9], [-50, -120]);
  const finalLetterScale = useTransform(scrollYProgress, [0.7, 0.9], [1.05, 0.9]);

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-background">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated Gradient Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[120px]"
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -80, 50, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[150px]"
            animate={{
              x: [0, -120, 80, 0],
              y: [0, 100, -60, 0],
              scale: [1, 0.8, 1.3, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-1/2 right-1/3 w-[350px] h-[350px] bg-accent/10 rounded-full blur-[100px]"
            animate={{
              x: [0, 80, -100, 0],
              y: [0, -120, 70, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Animated Gradient Waves */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(45deg, 
                hsl(210, 100%, 60%, 0.1) 0%, 
                hsl(192, 91%, 50%, 0.1) 25%, 
                hsl(180, 80%, 45%, 0.1) 50%, 
                hsl(220, 90%, 65%, 0.1) 75%, 
                hsl(160, 70%, 50%, 0.1) 100%)`,
              backgroundSize: '200% 200%',
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Floating Animated Shapes */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 60 + i * 20,
                height: 60 + i * 20,
                background: `radial-gradient(circle, hsl(${192 + i * 10}, 91%, ${50 + i * 5}%, 0.15), transparent)`,
                left: `${15 + i * 12}%`,
                top: `${10 + i * 15}%`,
              }}
              animate={{
                y: [0, -30 + i * 5, 0],
                x: [0, 20 - i * 3, 0],
                scale: [1, 1.2 - i * 0.05, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
          
          {/* Animated Mesh Pattern */}
          <motion.div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(0deg, transparent 24%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 76%, transparent 77%, transparent),
                linear-gradient(90deg, transparent 24%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 76%, transparent 77%, transparent)
              `,
              backgroundSize: '50px 50px',
            }}
            animate={{
              backgroundPosition: ['0% 0%', '50px 50px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Rotating Geometric Shapes */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`shape-${i}`}
              className="absolute"
              style={{
                width: 80 + i * 15,
                height: 80 + i * 15,
                left: `${5 + i * 11}%`,
                top: `${8 + i * 10}%`,
                border: `2px solid hsl(${192 + i * 8}, 91%, ${50 + i * 3}%, 0.2)`,
                borderRadius: i % 2 === 0 ? '50%' : '20%',
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.3, 0.8, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, 30 - i * 4, -20 + i * 3, 0],
                y: [0, -25 + i * 3, 20 - i * 2, 0],
              }}
              transition={{
                rotate: { duration: 15 + i * 2, repeat: Infinity, ease: "linear" },
                scale: { duration: 6 + i, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 12 + i * 1.5, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 10 + i * 1.2, repeat: Infinity, ease: "easeInOut" },
                delay: i * 0.3,
              }}
            />
          ))}
          
          {/* Animated Light Beams */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={`beam-${i}`}
              className="absolute"
              style={{
                width: '2px',
                height: '300px',
                background: `linear-gradient(to bottom, 
                  transparent, 
                  hsl(${192 + i * 15}, 91%, ${50 + i * 5}%, 0.3), 
                  transparent)`,
                left: `${20 + i * 20}%`,
                top: `${-10 + i * 5}%`,
                transformOrigin: 'center',
              }}
              animate={{
                rotate: [0, 360],
                scaleY: [1, 1.5, 0.8, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                rotate: { duration: 20 + i * 3, repeat: Infinity, ease: "linear" },
                scaleY: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
                delay: i * 0.8,
              }}
            />
          ))}
          
          {/* Pulsing Dots Grid */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`dot-${i}`}
              className="absolute rounded-full"
              style={{
                width: 8 + (i % 3) * 4,
                height: 8 + (i % 3) * 4,
                background: `hsl(${192 + (i % 6) * 8}, 91%, ${50 + (i % 4) * 5}%, 0.4)`,
                left: `${10 + (i % 4) * 25}%`,
                top: `${15 + Math.floor(i / 4) * 30}%`,
                boxShadow: `0 0 ${10 + i * 2}px hsl(${192 + (i % 6) * 8}, 91%, ${50 + (i % 4) * 5}%, 0.5)`,
              }}
              animate={{
                scale: [1, 2, 1],
                opacity: [0.3, 0.8, 0.3],
                y: [0, -20 + i * 2, 0],
              }}
              transition={{
                duration: 3 + (i % 4) * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
          
          {/* Rotating Rings */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`ring-${i}`}
              className="absolute rounded-full border-2"
              style={{
                width: 150 + i * 60,
                height: 150 + i * 60,
                borderColor: `hsl(${192 + i * 12}, 91%, ${50 + i * 4}%, 0.15)`,
                left: `${15 + i * 15}%`,
                top: `${20 + i * 12}%`,
                borderStyle: 'dashed',
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 0.9, 1],
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                rotate: { duration: 25 + i * 5, repeat: Infinity, ease: "linear" },
                scale: { duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
                delay: i * 0.4,
              }}
            />
          ))}
          
          {/* Floating Particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                width: 4 + (i % 3) * 2,
                height: 4 + (i % 3) * 2,
                background: `hsl(${192 + (i % 8) * 6}, 91%, ${50 + (i % 5) * 3}%, 0.6)`,
                left: `${5 + (i % 5) * 20}%`,
                top: `${10 + Math.floor(i / 5) * 25}%`,
                boxShadow: `0 0 ${6 + i}px hsl(${192 + (i % 8) * 6}, 91%, ${50 + (i % 5) * 3}%, 0.8)`,
              }}
              animate={{
                x: [0, 50 - i * 3, -30 + i * 2, 0],
                y: [0, -40 + i * 2, 30 - i * 2, 0],
                scale: [1, 1.5, 0.7, 1],
                opacity: [0.4, 0.9, 0.3, 0.4],
              }}
              transition={{
                duration: 10 + i * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          ))}
          
          {/* Animated Wave Lines */}
          <motion.svg
            className="absolute inset-0 opacity-20"
            style={{ pointerEvents: 'none' }}
            width="100%"
            height="100%"
          >
            {[...Array(3)].map((_, i) => (
              <motion.path
                key={`wave-${i}`}
                d={`M 0 ${200 + i * 150} Q ${200 + i * 100} ${150 + i * 50} ${400 + i * 200} ${200 + i * 150} T ${800 + i * 200} ${200 + i * 150}`}
                stroke={`hsl(${192 + i * 10}, 91%, ${50 + i * 5}%, 0.3)`}
                strokeWidth="2"
                fill="none"
                animate={{
                  d: [
                    `M 0 ${200 + i * 150} Q ${200 + i * 100} ${150 + i * 50} ${400 + i * 200} ${200 + i * 150} T ${800 + i * 200} ${200 + i * 150}`,
                    `M 0 ${200 + i * 150} Q ${200 + i * 100} ${250 - i * 50} ${400 + i * 200} ${200 + i * 150} T ${800 + i * 200} ${200 + i * 150}`,
                    `M 0 ${200 + i * 150} Q ${200 + i * 100} ${150 + i * 50} ${400 + i * 200} ${200 + i * 150} T ${800 + i * 200} ${200 + i * 150}`,
                  ],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 6 + i * 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
              />
            ))}
          </motion.svg>
          
          {/* Spinning Stars */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute"
              style={{
                width: 20 + i * 5,
                height: 20 + i * 5,
                left: `${12 + i * 14}%`,
                top: `${18 + i * 11}%`,
              }}
              animate={{
                rotate: [0, 360],
                scale: [1, 1.5, 0.8, 1],
                opacity: [0.3, 0.7, 0.3],
                x: [0, 25 - i * 3, -15 + i * 2, 0],
                y: [0, -20 + i * 2, 15 - i * 2, 0],
              }}
              transition={{
                rotate: { duration: 12 + i * 2, repeat: Infinity, ease: "linear" },
                scale: { duration: 4 + i * 0.8, repeat: Infinity, ease: "easeInOut" },
                opacity: { duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 8 + i * 1.2, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 7 + i * 1, repeat: Infinity, ease: "easeInOut" },
                delay: i * 0.25,
              }}
            >
              <svg viewBox="0 0 24 24" fill={`hsl(${192 + i * 8}, 91%, ${50 + i * 4}%, 0.4)`}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </motion.div>
          ))}
        </div>
        
        {/* Background Glow */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/15 rounded-full blur-[150px]"
            animate={{
              scale: [1, 1.2, 0.9, 1],
              opacity: [0.15, 0.25, 0.15, 0.15],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Particle Burst Effect */}
        <motion.div
          style={{ opacity: particleOpacity }}
          className="absolute inset-0 pointer-events-none z-30"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            {particles.map((particle) => {
              const angleRad = (particle.angle * Math.PI) / 180;
              const x = Math.cos(angleRad) * particle.distance;
              const y = Math.sin(angleRad) * particle.distance;
              
              return (
                <motion.div
                  key={particle.id}
                  style={{
                    x: useTransform(particleProgress, [0, 1], [0, x]),
                    y: useTransform(particleProgress, [0, 1], [0, y - 50]),
                    rotate: useTransform(particleProgress, [0, 1], [0, particle.rotation]),
                    scale: useTransform(particleProgress, [0, 0.5, 1], [0, 1.2, 0.8]),
                    opacity: useTransform(particleProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
                  }}
                  className="absolute"
                >
                  {particle.shape === 0 && (
                    <div
                      className="rounded-full"
                      style={{
                        width: particle.size,
                        height: particle.size,
                        backgroundColor: particle.color,
                        boxShadow: `0 0 ${particle.size}px ${particle.color}`,
                      }}
                    />
                  )}
                  {particle.shape === 1 && (
                    <div
                      className="rounded-sm"
                      style={{
                        width: particle.size,
                        height: particle.size,
                        backgroundColor: particle.color,
                        boxShadow: `0 0 ${particle.size}px ${particle.color}`,
                      }}
                    />
                  )}
                  {particle.shape === 2 && (
                    <svg
                      width={particle.size * 1.5}
                      height={particle.size * 1.5}
                      viewBox="0 0 24 24"
                      fill={particle.color}
                      style={{
                        filter: `drop-shadow(0 0 ${particle.size / 2}px ${particle.color})`,
                      }}
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Envelope Container */}
        <motion.div
          style={{ opacity: envelopeOpacity, scale: envelopeScale }}
          className="absolute flex items-center justify-center"
        >
          <div className="relative w-[400px] h-[280px] md:w-[500px] md:h-[350px]" style={{ perspective: '1000px' }}>
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4285F4] to-[#1a73e8] border border-primary-foreground/10 shadow-2xl" />
            
            {/* Envelope Body - Gmail "M" Logo Pattern */}
            <div className="absolute inset-0 rounded-xl overflow-hidden">
              {/* Left vertical stroke - Blue */}
              <div className="absolute left-0 top-0 w-[30%] h-full bg-[#4285F4] rounded-l-xl" />
              
              {/* Right vertical stroke - Green */}
              <div className="absolute right-0 top-0 w-[30%] h-full bg-[#34A853] rounded-r-xl" />
              
              {/* Center section with red diagonals forming "V" */}
              <div className="absolute left-[30%] right-[30%] top-0 bottom-0">
                {/* Left red diagonal (left side of "V") */}
                <div 
                  className="absolute left-0 top-0 w-full h-full bg-[#EA4335]"
                  style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}
                />
                {/* Right red diagonal (right side of "V") */}
                <div 
                  className="absolute right-0 top-0 w-full h-full bg-[#EA4335]"
                  style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }}
                />
              </div>
              
              {/* Yellow triangle at top right (where red diagonal meets green vertical) */}
              <div 
                className="absolute top-0 right-[30%] w-[22%] h-[28%] bg-[#FBBC04] z-10"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
              />
            </div>

            {/* Envelope Flap - Red (Gmail main color) */}
            <motion.div
              style={{ rotateX: flapRotate, zIndex: flapZ }}
              className="absolute -top-px left-0 right-0 h-[55%] origin-top"
            >
              <div 
                className="absolute inset-0 bg-[#EA4335] border-b border-primary-foreground/5"
                style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
              />
              <div 
                className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"
                style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
              />
              <div className="absolute top-[30%] left-1/2 -translate-x-1/2">
                <BrandMark size={64} variant="seal" />
              </div>
            </motion.div>

            <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none" />
          </div>
        </motion.div>

        {/* Letter/Email Card */}
        <motion.div
          style={{ 
            y: useTransform(scrollYProgress, [0.2, 0.5, 0.7, 0.9], [100, -50, -50, -120]),
            scale: useTransform(scrollYProgress, [0.2, 0.5, 0.7, 0.9], [0.8, 1, 1.05, 0.9]),
            opacity: letterOpacity,
          }}
          className="absolute w-[350px] md:w-[450px] z-20"
        >
          <div className="relative bg-gradient-to-br from-[hsl(210,40%,98%)] to-[hsl(210,40%,94%)] rounded-2xl p-8 shadow-2xl border border-primary-foreground/5">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-muted-foreground/10">
              <BrandMark size={48} variant="avatar" />
              <div>
                <div className="text-primary font-semibold">Vedha</div>
                <div className="text-muted-foreground text-sm">hello@vedha.com</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <motion.h3 
                style={{ opacity: titleOpacity, y: titleY }}
                className="text-2xl md:text-3xl font-bold text-primary"
              >
                Introducing
                <br />
                <span className="text-gradient">Email Marketing</span>
              </motion.h3>
              
              <motion.p 
                style={{ opacity: subtitleOpacity, y: subtitleY }}
                className="text-muted-foreground"
              >
                The future of email is here. Beautiful campaigns that convert, powered by AI, designed for growth.
              </motion.p>
              
              <motion.div
                style={{ 
                  opacity: useTransform(scrollYProgress, [0.75, 0.85], [0, 1]),
                  y: useTransform(scrollYProgress, [0.75, 0.85], [20, 0]),
                }}
                className="pt-4"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-full font-semibold text-sm">
                  <span>Get Started</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </motion.div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent/10 rounded-full blur-xl" />
          </div>
        </motion.div>

        {/* Orbiting Email Icons */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0.5, 0.65, 0.9, 1], [0, 1, 1, 0]) }}
          className="absolute inset-0 pointer-events-none z-10"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            {orbitingItems.map((item, index) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{
                    x: useTransform(
                      scrollYProgress,
                      [0.5, 0.65, 0.9],
                      [0, Math.cos(((item.angle + 0) * Math.PI) / 180) * item.radius, Math.cos(((item.angle + 90 * item.speed) * Math.PI) / 180) * item.radius]
                    ),
                    y: useTransform(
                      scrollYProgress,
                      [0.5, 0.65, 0.9],
                      [0, Math.sin(((item.angle + 0) * Math.PI) / 180) * item.radius - 60, Math.sin(((item.angle + 90 * item.speed) * Math.PI) / 180) * item.radius - 60]
                    ),
                    scale: useTransform(scrollYProgress, [0.5, 0.65], [0, 1]),
                    rotate: useTransform(scrollYProgress, [0.65, 0.9], [0, 360 * item.speed]),
                  }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    y: { duration: 2 + index * 0.3, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-accent/30 blur-xl" style={{ transform: 'scale(2)' }} />
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(222,84%,18%)] to-[hsl(222,84%,12%)] border border-accent/30 shadow-lg backdrop-blur-sm">
                      <Icon size={item.size} className="text-accent" strokeWidth={1.5} />
                    </div>
                    {item.hasNotification && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 500 }}
                        className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-destructive flex items-center justify-center"
                      >
                        <span className="text-[10px] font-bold text-destructive-foreground">{item.notificationCount}</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Additional floating badges */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0.6, 0.75, 0.9, 1], [0, 1, 1, 0]) }}
          className="absolute inset-0 pointer-events-none z-10"
        >
          <motion.div
            style={{
              x: useTransform(scrollYProgress, [0.6, 0.75], [-100, -180]),
              y: useTransform(scrollYProgress, [0.6, 0.75], [0, -100]),
              scale: useTransform(scrollYProgress, [0.6, 0.75], [0, 1]),
              rotate: useTransform(scrollYProgress, [0.6, 0.9], [-20, 10]),
            }}
            className="absolute top-1/2 left-1/2"
          >
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-[hsl(210,100%,60%)] text-primary font-bold text-sm shadow-lg">
              ✨ NEW
            </div>
          </motion.div>

          <motion.div
            style={{
              x: useTransform(scrollYProgress, [0.65, 0.8], [100, 200]),
              y: useTransform(scrollYProgress, [0.65, 0.8], [0, -80]),
              scale: useTransform(scrollYProgress, [0.65, 0.8], [0, 1]),
              rotate: useTransform(scrollYProgress, [0.65, 0.9], [20, -5]),
            }}
            className="absolute top-1/2 left-1/2"
          >
            <div className="px-4 py-2 rounded-full bg-[hsl(160,70%,45%)] text-primary-foreground font-bold text-sm shadow-lg flex items-center gap-2">
              <span>📈</span> 99% Delivery
            </div>
          </motion.div>

          <motion.div
            style={{
              x: useTransform(scrollYProgress, [0.7, 0.85], [0, -160]),
              y: useTransform(scrollYProgress, [0.7, 0.85], [50, 140]),
              scale: useTransform(scrollYProgress, [0.7, 0.85], [0, 1]),
              rotate: useTransform(scrollYProgress, [0.7, 0.9], [10, -10]),
            }}
            className="absolute top-1/2 left-1/2"
          >
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[hsl(280,70%,50%)] to-[hsl(320,70%,50%)] text-primary-foreground font-bold text-sm shadow-lg">
              🤖 AI Powered
            </div>
          </motion.div>

          <motion.div
            style={{
              x: useTransform(scrollYProgress, [0.72, 0.87], [50, 180]),
              y: useTransform(scrollYProgress, [0.72, 0.87], [50, 120]),
              scale: useTransform(scrollYProgress, [0.72, 0.87], [0, 1]),
              rotate: useTransform(scrollYProgress, [0.72, 0.9], [-15, 8]),
            }}
            className="absolute top-1/2 left-1/2"
          >
            <div className="px-4 py-2 rounded-full bg-accent/90 text-primary font-bold text-sm shadow-lg">
              📧 +10M Emails/day
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [1, 0.5, 0.5, 0]) }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-primary-foreground/50 text-sm">Scroll to reveal</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2"
            >
              <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnvelopeReveal;
