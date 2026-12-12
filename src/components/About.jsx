import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Target, Heart, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'We believe every business deserves powerful email marketing tools, not just enterprise companies.',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Every feature we build starts with understanding what our customers truly need to succeed.',
  },
  {
    icon: Lightbulb,
    title: 'Continuous Innovation',
    description: 'We push the boundaries of what email marketing can do with AI and smart automation.',
  },
];

const About = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms
  const orb1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const orb2X = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Parallax Background Orbs */}
      <motion.div 
        style={{ y: orb1Y }}
        className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: orb2Y, x: orb2X }}
        className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-accent/6 rounded-full blur-[100px] pointer-events-none" 
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-sm font-semibold text-accent mb-4 tracking-wide uppercase">
              About Vedha
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
              Empowering marketers to
              <br />
              <span className="text-gradient">connect & grow</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded in 2025, Vedha was born from a simple idea: email marketing should be powerful yet accessible. 
              We've built the tools we wished we had—intuitive, AI-powered, and designed to help businesses of all sizes 
              create meaningful connections with their audience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, over 10,000 businesses trust Vedha to power their email campaigns, sending millions of emails 
              that drive real engagement and growth. We're just getting started.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-10">
              {[
                { value: '10K+', label: 'Businesses' },
                { value: '50M+', label: 'Emails Sent' },
                { value: '99.9%', label: 'Uptime' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                >
                  <div className="text-3xl font-bold text-accent">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Values Cards */}
          <div className="space-y-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 40 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                  whileHover={{ 
                    x: 8,
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                  className="group relative p-6 rounded-2xl backdrop-blur-xl border border-border/30 hover:border-accent/50 transition-all duration-300 cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--card) / 0.5) 0%, hsl(var(--card) / 0.3) 100%)',
                  }}
                >
                  {/* Hover Glow */}
                  <div className="absolute -inset-1 rounded-2xl bg-accent/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
