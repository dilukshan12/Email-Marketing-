import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Target, TrendingUp, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Send millions of emails in seconds with our optimized infrastructure.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Target,
    title: 'Precision Targeting',
    description: 'AI-powered segmentation that finds your ideal audience automatically.',
    color: 'from-accent to-blue-500',
  },
  {
    icon: TrendingUp,
    title: 'Growth Engine',
    description: 'Watch your subscriber list grow with smart capture tools.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Deep Analytics',
    description: 'Understand every click, open, and conversion in real-time.',
    color: 'from-purple-400 to-pink-500',
  },
];

const HorizontalScroll = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.8]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Section Title - fades out */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="absolute top-20 left-0 right-0 text-center z-10"
        >
          <span className="text-sm font-semibold text-accent tracking-widest uppercase">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2">
            Power at your fingertips
          </h2>
        </motion.div>

        {/* Horizontal Cards */}
        <div className="h-full flex items-center">
          <motion.div style={{ x }} className="flex gap-8 pl-[50vw]">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ 
                    y: -12, 
                    scale: 1.02,
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                  className="group relative flex-shrink-0 w-[80vw] md:w-[50vw] lg:w-[35vw] h-[60vh] rounded-3xl backdrop-blur-xl border border-border/30 p-10 flex flex-col justify-between overflow-hidden cursor-pointer hover:border-accent/50 transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--card) / 0.6) 0%, hsl(var(--card) / 0.3) 100%)',
                  }}
                >
                  {/* Hover Glow */}
                  <div className="absolute -inset-1 rounded-3xl bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
                  
                  {/* Background Gradient */}
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${feature.color} opacity-10 blur-3xl group-hover:opacity-25 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-8`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-6" />
                    <span className="text-sm text-muted-foreground">0{index + 1}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HorizontalScroll;
