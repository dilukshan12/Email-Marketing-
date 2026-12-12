import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Sparkles, BarChart3, Zap, Shield, Users, Palette } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Content',
    description: 'Generate compelling email copy and subject lines with advanced AI that understands your brand voice.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time insights into open rates, click-through rates, and conversion metrics that matter.',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast Delivery',
    description: 'Enterprise-grade infrastructure ensuring your emails reach inboxes instantly, every time.',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 compliant with end-to-end encryption protecting your data and your customers.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: Users,
    title: 'Smart Segmentation',
    description: 'Automatically segment your audience based on behavior, preferences, and engagement patterns.',
    color: 'from-rose-400 to-red-500',
  },
  {
    icon: Palette,
    title: 'Drag & Drop Builder',
    description: 'Create beautiful, responsive emails with our intuitive visual editor—no code required.',
    color: 'from-indigo-400 to-violet-500',
  },
];

const FeatureCard = ({ feature, index }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="group relative p-8 rounded-3xl backdrop-blur-xl border border-border/30 hover:border-accent/50 transition-all duration-500 cursor-pointer overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, hsl(var(--card) / 0.6) 0%, hsl(var(--card) / 0.3) 100%)',
      }}
    >
      {/* Hover Glow */}
      <div className="absolute -inset-1 rounded-3xl bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
      
      {/* Background Gradient */}
      <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${feature.color} opacity-10 blur-3xl group-hover:opacity-25 transition-opacity duration-500`} />
      
      <div className="relative z-10">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
        >
          <Icon className="w-7 h-7 text-white" />
        </motion.div>
        <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
      </div>
      
      {/* Card number indicator */}
      <div className="absolute bottom-6 right-6 text-sm text-muted-foreground/50 font-mono">
        0{index + 1}
      </div>
    </motion.div>
  );
};

const Features = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms for background orbs
  const orb1Y = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const orb1X = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const orb2X = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const orb3Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <section id="features" ref={sectionRef} className="py-32 bg-secondary/30 relative overflow-hidden">
      {/* Parallax Background Orbs */}
      <motion.div 
        style={{ y: orb1Y, x: orb1X }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/10 to-blue-500/5 rounded-full blur-[150px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: orb2Y, x: orb2X }}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-500/10 to-pink-500/5 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: orb3Y, scale: orb3Scale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-yellow-500/5 to-orange-500/5 rounded-full blur-[180px] pointer-events-none" 
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block text-sm font-semibold text-accent mb-4 tracking-widest uppercase">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
            Everything you need to
            <br />
            <span className="text-gradient">grow your audience</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful tools designed to help you create, send, and optimize email campaigns that drive real results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
