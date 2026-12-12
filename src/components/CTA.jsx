import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms for glow orbs
  const orb1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const orb1X = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const orb2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.9]);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background Glow with Parallax */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          style={{ y: orb1Y, x: orb1X }}
          className="absolute w-[800px] h-[400px] bg-accent/10 rounded-full blur-[100px]" 
        />
        <motion.div 
          style={{ y: orb2Y, scale: orb2Scale }}
          className="absolute w-[500px] h-[300px] bg-accent/5 rounded-full blur-[80px]" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-6">
            Ready to transform your
            <br />
            <span className="text-gradient">email marketing?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of marketers who are already seeing incredible results with Vedha. Start your free trial today—no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" className="group">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
