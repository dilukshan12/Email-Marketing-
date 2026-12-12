import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const steps = [
  {
    number: '01',
    title: 'Design Your Campaign',
    description: 'Use our intuitive drag-and-drop builder or choose from 100+ professionally designed templates.',
  },
  {
    number: '02',
    title: 'Target Your Audience',
    description: 'Leverage AI-powered segmentation to reach the right people with personalized content.',
  },
  {
    number: '03',
    title: 'Send & Optimize',
    description: 'Schedule your campaign and let our AI optimize send times for maximum engagement.',
  },
  {
    number: '04',
    title: 'Analyze & Grow',
    description: 'Track real-time analytics and use insights to continuously improve your results.',
  },
];

const HowItWorks = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  // Parallax transforms for background orbs
  const orb1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const orb1X = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section id="how-it-works" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Background Accent with Parallax */}
      <motion.div 
        style={{ y: orb1Y, x: orb1X }}
        className="absolute top-1/2 left-0 w-1/2 h-96 bg-accent/5 rounded-r-full blur-3xl -translate-y-1/2 pointer-events-none" 
      />
      <motion.div 
        style={{ y: orb2Y }}
        className="absolute bottom-1/4 right-0 w-1/3 h-64 bg-accent/8 rounded-l-full blur-3xl pointer-events-none" 
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block text-sm font-semibold text-accent mb-4 tracking-wide uppercase">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
            Simple, powerful, <span className="text-gradient">effective</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Get started in minutes and see results from day one.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-accent-gradient"
            />
          </div>

          {/* Steps */}
          <div className="space-y-16">
            {steps.map((step, index) => {
              const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  ref={ref}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Number Indicator */}
                  <div className="absolute left-8 md:left-1/2 w-16 h-16 -translate-x-1/2 rounded-full bg-background border-4 border-accent flex items-center justify-center z-10 shadow-glow">
                    <span className="text-lg font-bold text-accent">{step.number}</span>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ml-24 md:ml-0 ${isEven ? 'md:pr-20 md:text-right' : 'md:pl-20'}`}>
                    <div 
                      className="group relative p-8 rounded-2xl backdrop-blur-xl border border-border/30 shadow-soft hover:border-accent/50 hover:shadow-[0_20px_50px_-20px_hsl(var(--accent)/0.3)] transition-all duration-300"
                      style={{
                        background: 'linear-gradient(135deg, hsl(var(--card) / 0.6) 0%, hsl(var(--card) / 0.4) 100%)',
                      }}
                    >
                      {/* Hover Glow */}
                      <div className="absolute -inset-1 rounded-2xl bg-accent/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
                      <h3 className="text-2xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
