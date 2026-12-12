import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const words = ['Create.', 'Automate.', 'Convert.', 'Grow.'];

const TextReveal = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 md:gap-x-12">
          {words.map((word, index) => {
            const start = index * 0.15;
            const end = start + 0.3;
            
            return (
              <WordReveal
                key={word}
                word={word}
                scrollYProgress={scrollYProgress}
                start={start}
                end={end}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

const WordReveal = ({ word, scrollYProgress, start, end }) => {
  const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
  const y = useTransform(scrollYProgress, [start, end], [20, 0]);
  const scale = useTransform(scrollYProgress, [start, end], [0.95, 1]);

  return (
    <motion.span
      style={{ opacity, y, scale }}
      className="text-5xl md:text-7xl lg:text-9xl font-bold text-foreground tracking-tight"
    >
      {word}
    </motion.span>
  );
};

export default TextReveal;
