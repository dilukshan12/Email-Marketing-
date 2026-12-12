import BrandMark from './BrandMark';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useMemo } from 'react';
import { 
  Sparkles, 
  BarChart2, 
  Users, 
  Zap, 
  Send, 
  MousePointer2, 
  Layers, 
  Palette,
  TrendingUp,
  Mail,
  CheckCircle2
} from 'lucide-react';

// Generate floating particles
const generateParticles = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 15 + Math.random() * 20,
    delay: Math.random() * 5,
    opacity: 0.1 + Math.random() * 0.3,
  }));
};

// Floating UI elements that orbit around the dashboard
const floatingElements = [
  { Icon: Sparkles, label: 'AI Generated', color: 'from-yellow-400 to-orange-500', angle: 0, radius: 380 },
  { Icon: BarChart2, label: 'Analytics', color: 'from-purple-400 to-pink-500', angle: 72, radius: 350 },
  { Icon: Users, label: '10K+ Users', color: 'from-cyan-400 to-blue-500', angle: 144, radius: 400 },
  { Icon: Zap, label: 'Instant Send', color: 'from-green-400 to-emerald-500', angle: 216, radius: 360 },
  { Icon: Send, label: 'Delivered', color: 'from-rose-400 to-red-500', angle: 288, radius: 390 },
];

// Toolbar items for the dashboard mockup
const toolbarItems = [
  { Icon: MousePointer2, active: false },
  { Icon: Layers, active: true },
  { Icon: Palette, active: false },
  { Icon: Sparkles, active: false },
];

const ProductShowcase = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const particles = useMemo(() => generateParticles(40), []);

  // Transform values for cinematic effect
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.8, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -50]);
  const rotateX = useTransform(scrollYProgress, [0, 0.3], [15, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.3], [-5, 0]);
  
  // Text animations
  const titleOpacity = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.5], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.5], [60, 0, 0, -40]);
  const titleScale = useTransform(scrollYProgress, [0, 0.15], [0.9, 1]);
  
  const subtitleOpacity = useTransform(scrollYProgress, [0.1, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0.1, 0.25, 0.45, 0.55], [40, 0, 0, -30]);

  // Dashboard element animations
  const sidebarOpacity = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]);
  const contentOpacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  const cursorX = useTransform(scrollYProgress, [0.25, 0.4, 0.5], ['20%', '60%', '75%']);
  const cursorY = useTransform(scrollYProgress, [0.25, 0.4, 0.5], ['30%', '50%', '40%']);
  const cursorOpacity = useTransform(scrollYProgress, [0.25, 0.3, 0.55, 0.6], [0, 1, 1, 0]);

  // Floating elements animation
  const floatingOpacity = useTransform(scrollYProgress, [0.3, 0.45, 0.75, 0.85], [0, 1, 1, 0]);
  const floatingScale = useTransform(scrollYProgress, [0.3, 0.45], [0.5, 1]);

  // Second section animations
  const section2Opacity = useTransform(scrollYProgress, [0.5, 0.65, 0.85, 1], [0, 1, 1, 0.8]);
  const section2Scale = useTransform(scrollYProgress, [0.5, 0.65, 0.85, 1], [0.9, 1, 1, 1]);
  const section2Y = useTransform(scrollYProgress, [0.5, 0.65], [80, 0]);

  // Stats counter animation
  const statsProgress = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-primary">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {/* Floating Orbs with smooth movement */}
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.15, 0.25, 0.15],
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-accent/20 rounded-full blur-[180px]" 
          />
          
          <motion.div 
            animate={{ 
              x: [-80, 80, -80],
              y: [-50, 50, -50],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[15%] w-[500px] h-[500px] bg-purple-500/15 rounded-full blur-[120px]" 
          />
          
          <motion.div 
            animate={{ 
              x: [60, -60, 60],
              y: [40, -40, 40],
              scale: [1.1, 0.9, 1.1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px]" 
          />

          <motion.div 
            animate={{ 
              x: [-40, 40, -40],
              y: [30, -30, 30],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[60%] left-[25%] w-[350px] h-[350px] bg-pink-500/10 rounded-full blur-[90px]" 
          />

          <motion.div 
            animate={{ 
              x: [50, -50, 50],
              y: [-25, 25, -25],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[30%] right-[20%] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px]" 
          />

          {/* Animated Mesh Gradient Overlay */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse at 20% 30%, hsl(192, 91%, 50%, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, hsl(280, 70%, 50%, 0.06) 0%, transparent 50%),
                radial-gradient(ellipse at 40% 80%, hsl(210, 100%, 50%, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 70% 70%, hsl(160, 70%, 45%, 0.05) 0%, transparent 50%)
              `,
            }}
            animate={{
              opacity: [0.5, 1, 0.7, 1, 0.5],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Floating Particles */}
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-accent"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
                opacity: particle.opacity,
              }}
              animate={{
                y: [0, -80, 0],
                x: [0, Math.random() > 0.5 ? 20 : -20, 0],
                opacity: [particle.opacity, particle.opacity * 2, particle.opacity],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Animated Grid Pattern */}
          <motion.div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(hsl(var(--primary-foreground) / 0.03) 1px, transparent 1px),
                linear-gradient(90deg, hsl(var(--primary-foreground) / 0.03) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
            animate={{
              backgroundPosition: ['0px 0px', '60px 60px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Scanning Line Effect */}
          <motion.div
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent"
            animate={{
              top: ['-5%', '105%'],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Pulse Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute rounded-full border border-accent/10"
                style={{
                  width: 200 + ring * 200,
                  height: 200 + ring * 200,
                  left: -(200 + ring * 200) / 2,
                  top: -(200 + ring * 200) / 2,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.15, 0, 0.15],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  delay: ring * 1.2,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* Corner Glow Accents */}
          <motion.div
            className="absolute top-0 left-0 w-[400px] h-[400px]"
            style={{
              background: 'radial-gradient(circle at top left, hsl(192, 91%, 50%, 0.12) 0%, transparent 60%)',
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-[500px] h-[500px]"
            style={{
              background: 'radial-gradient(circle at bottom right, hsl(280, 70%, 50%, 0.1) 0%, transparent 60%)',
            }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
        </div>

        {/* First Content Block */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-30"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-accent text-sm font-semibold tracking-widest uppercase mb-4 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Introducing
            <Sparkles className="w-4 h-4" />
          </motion.span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground tracking-tight mb-6">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Email{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-gradient"
            >
              Studio
            </motion.span>
          </h2>
          <motion.p
            style={{ opacity: subtitleOpacity, y: subtitleY }}
            className="text-xl md:text-2xl text-primary-foreground/60 max-w-2xl"
          >
            The most powerful email builder ever created.
          </motion.p>
        </motion.div>

        {/* Product Visual */}
        <motion.div
          style={{ 
            scale, 
            opacity, 
            y,
            rotateX,
            rotateY,
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
        >
          <div className="relative w-[90vw] max-w-5xl aspect-video" style={{ perspective: '2000px' }}>
            {/* Glowing Dashboard Mockup */}
            <motion.div 
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[hsl(222,84%,12%)] to-[hsl(222,84%,8%)] border border-primary-foreground/10 shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Top Bar */}
              <div className="h-10 bg-[hsl(222,84%,10%)] border-b border-primary-foreground/10 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="w-3 h-3 rounded-full bg-red-500/70 cursor-pointer" 
                  />
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="w-3 h-3 rounded-full bg-yellow-500/70 cursor-pointer" 
                  />
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="w-3 h-3 rounded-full bg-green-500/70 cursor-pointer" 
                  />
                </div>
                
                {/* Toolbar */}
                <div className="flex items-center gap-1">
                  {toolbarItems.map((item, i) => {
                    const Icon = item.Icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className={`p-1.5 rounded-md ${item.active ? 'bg-accent/20 text-accent' : 'text-primary-foreground/40 hover:text-primary-foreground/70'}`}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="px-3 py-1 rounded-full bg-accent text-primary text-xs font-semibold flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3" />
                    Live
                  </motion.div>
                </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="p-6 grid grid-cols-4 gap-4 h-[calc(100%-2.5rem)]">
                {/* Sidebar */}
                <motion.div 
                  style={{ opacity: sidebarOpacity }}
                  className="col-span-1 space-y-3"
                >
                  {[
                    { icon: Mail, label: 'Campaigns', active: false },
                    { icon: Layers, label: 'Templates', active: true },
                    { icon: Users, label: 'Audience', active: false },
                    { icon: BarChart2, label: 'Analytics', active: false },
                    { icon: Sparkles, label: 'AI Writer', active: false },
                    { icon: Send, label: 'Sent', active: false },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className={`h-10 rounded-lg flex items-center gap-3 px-3 ${
                          item.active 
                            ? 'bg-accent/20 border border-accent/30' 
                            : 'bg-primary-foreground/5 hover:bg-primary-foreground/10'
                        } transition-colors cursor-pointer`}
                      >
                        <Icon className={`w-4 h-4 ${item.active ? 'text-accent' : 'text-primary-foreground/50'}`} />
                        <span className={`text-xs ${item.active ? 'text-accent font-medium' : 'text-primary-foreground/50'}`}>
                          {item.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </motion.div>
                
                {/* Main Content */}
                <motion.div 
                  style={{ opacity: contentOpacity }}
                  className="col-span-3 space-y-4"
                >
                  {/* Header with typing effect */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 px-4 bg-primary-foreground/10 rounded-lg flex items-center">
                        <motion.span 
                          className="text-xs text-primary-foreground/70"
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Welcome Email Template|
                        </motion.span>
                      </div>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 rounded-full border-2 border-accent/30 border-t-accent"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="px-3 py-1.5 rounded-lg bg-primary-foreground/10 text-xs text-primary-foreground/60">
                        Draft
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 rounded-lg bg-accent text-primary text-xs font-semibold flex items-center gap-1"
                      >
                        <Send className="w-3 h-3" />
                        Send
                      </motion.div>
                    </div>
                  </div>

                  {/* Template Cards */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { title: 'Welcome', opens: '68%', gradient: 'from-cyan-500/20 to-blue-500/10' },
                      { title: 'Newsletter', opens: '45%', gradient: 'from-purple-500/20 to-pink-500/10' },
                      { title: 'Promo', opens: '72%', gradient: 'from-yellow-500/20 to-orange-500/10' },
                    ].map((template, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.15 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className={`aspect-video rounded-xl bg-gradient-to-br ${template.gradient} border border-accent/20 p-3 flex flex-col justify-between cursor-pointer group`}
                      >
                        <div className="text-xs text-primary-foreground/70 font-medium">{template.title}</div>
                        <div className="flex items-center gap-1 text-[10px] text-accent">
                          <TrendingUp className="w-3 h-3" />
                          {template.opens} opens
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Email Preview Area */}
                  <motion.div 
                    className="flex-1 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 min-h-[180px] p-4 relative overflow-hidden"
                    whileHover={{ borderColor: 'hsl(var(--accent) / 0.3)' }}
                  >
                    {/* Email Content Preview */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <BrandMark size={32} variant="avatar" />
                        <div className="space-y-1">
                          <div className="h-2 w-24 bg-primary-foreground/20 rounded" />
                          <div className="h-1.5 w-32 bg-primary-foreground/10 rounded" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '80%' }}
                          transition={{ delay: 0.8, duration: 0.5 }}
                          className="h-3 bg-primary-foreground/15 rounded" 
                        />
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '65%' }}
                          transition={{ delay: 1, duration: 0.5 }}
                          className="h-3 bg-primary-foreground/10 rounded" 
                        />
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '70%' }}
                          transition={{ delay: 1.2, duration: 0.5 }}
                          className="h-3 bg-primary-foreground/10 rounded" 
                        />
                      </div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.5 }}
                        className="w-20 h-6 rounded-full bg-accent/30 mt-4"
                      />
                    </div>

                    {/* Success indicator */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 2, type: "spring" }}
                      className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-[10px]"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      Optimized
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Animated Cursor */}
              <motion.div
                style={{ 
                  left: cursorX, 
                  top: cursorY,
                  opacity: cursorOpacity,
                }}
                className="absolute pointer-events-none z-50"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                >
                  <MousePointer2 className="w-6 h-6 text-accent drop-shadow-[0_0_10px_hsl(var(--accent))]" />
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.5, 0] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
                  className="absolute top-0 left-0 w-6 h-6 rounded-full bg-accent/30"
                />
              </motion.div>
            </motion.div>

            {/* Glow Effect */}
            <motion.div 
              animate={{ 
                opacity: [0.1, 0.2, 0.1],
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-8 bg-accent/10 rounded-3xl blur-3xl -z-10" 
            />
          </div>
        </motion.div>

        {/* Floating UI Elements */}
        <motion.div
          style={{ opacity: floatingOpacity, scale: floatingScale }}
          className="absolute inset-0 pointer-events-none z-10"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            {floatingElements.map((element, index) => {
              const Icon = element.Icon;
              const angleRad = (element.angle * Math.PI) / 180;
              const x = Math.cos(angleRad) * element.radius;
              const y = Math.sin(angleRad) * element.radius;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: [x, x + 10, x],
                    y: [y, y - 15, y],
                  }}
                  transition={{ 
                    delay: 0.1 * index,
                    duration: 3 + index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute"
                  style={{ x, y }}
                >
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className={`px-4 py-2 rounded-full bg-gradient-to-r ${element.color} text-white text-sm font-semibold shadow-lg flex items-center gap-2 backdrop-blur-sm`}
                  >
                    <Icon className="w-4 h-4" />
                    {element.label}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Second Content Block - Features */}
        <motion.div
          style={{ opacity: section2Opacity, scale: section2Scale, y: section2Y }}
          className="absolute inset-0 flex items-center justify-center z-30"
        >
          <div className="text-center px-6 max-w-4xl">
            <motion.h3 
              className="text-4xl md:text-6xl font-bold text-primary-foreground tracking-tight mb-8"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Drag. Drop.
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gradient"
              >
                Done.
              </motion.span>
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { value: '100+', label: 'Templates', icon: Layers },
                { value: '50%', label: 'Faster Creation', icon: Zap },
                { value: '2x', label: 'Engagement', icon: TrendingUp },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="text-center p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/20 flex items-center justify-center"
                    >
                      <Icon className="w-6 h-6 text-accent" />
                    </motion.div>
                    <motion.div 
                      className="text-4xl md:text-5xl font-bold text-accent mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 200 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-primary-foreground/60">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;