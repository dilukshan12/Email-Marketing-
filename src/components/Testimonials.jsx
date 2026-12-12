import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Vedha transformed our email marketing. Our open rates increased by 67% in just two months.",
    author: "Sarah Chen",
    role: "Head of Marketing",
    company: "TechFlow",
    rating: 5,
  },
  {
    quote: "The AI-powered content suggestions are incredible. It's like having a marketing expert on the team.",
    author: "Marcus Johnson",
    role: "Founder & CEO",
    company: "GrowthLab",
    rating: 5,
  },
  {
    quote: "Finally, an email platform that's both powerful and actually easy to use. Highly recommended.",
    author: "Emma Rodriguez",
    role: "Marketing Director",
    company: "Innovate Co",
    rating: 5,
  },
];

const Testimonials = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms for glow orbs
  const orb1Y = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const orb1X = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const orb2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.4, 1]);

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-hero-gradient relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      
      {/* Parallax Glow Orbs */}
      <motion.div 
        style={{ y: orb1Y, x: orb1X }}
        className="absolute top-1/2 right-0 w-48 h-48 md:w-96 md:h-96 bg-accent/10 rounded-full blur-[64px] md:blur-[128px] -translate-y-1/2 translate-x-1/2" 
      />
      <motion.div 
        style={{ y: orb2Y, scale: orb2Scale }}
        className="absolute top-1/4 left-0 w-32 h-32 md:w-64 md:h-64 bg-accent/8 rounded-full blur-[50px] md:blur-[100px] -translate-x-1/2" 
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block text-xs sm:text-sm font-semibold text-accent mb-3 sm:mb-4 tracking-wide uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">
            Powering marketers
            <br />
            <span className="text-gradient">around the world</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => {
            const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

            return (
              <motion.div
                key={index}
                ref={ref}
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group relative backdrop-blur-xl border border-primary-foreground/20 rounded-2xl p-6 sm:p-8 hover:border-accent/50 transition-all duration-300 cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--primary-foreground) / 0.08) 0%, hsl(var(--primary-foreground) / 0.04) 100%)',
                }}
              >
                {/* Hover Glow */}
                <div className="absolute -inset-1 rounded-2xl bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
                {/* Stars */}
                <div className="flex gap-1 mb-4 sm:mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-accent text-accent" />
                  ))}
                </div>

                <blockquote className="text-base sm:text-lg text-primary-foreground/90 mb-6 sm:mb-8 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div>
                  <div className="font-semibold text-sm sm:text-base text-primary-foreground">{testimonial.author}</div>
                  <div className="text-xs sm:text-sm text-primary-foreground/60">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
