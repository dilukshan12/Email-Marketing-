import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Starter',
    price: '$19',
    period: '/month',
    description: 'Perfect for small teams getting started with email marketing.',
    features: [
      'Up to 5,000 subscribers',
      '10,000 emails/month',
      'Basic templates',
      'Email support',
      'Basic analytics',
      'Single user',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For growing businesses that need advanced features.',
    features: [
      'Up to 25,000 subscribers',
      'Unlimited emails',
      'Advanced templates',
      'Priority support',
      'Advanced analytics',
      'Up to 5 users',
      'A/B testing',
      'Automation workflows',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with custom requirements.',
    features: [
      'Unlimited subscribers',
      'Unlimited emails',
      'Custom templates',
      'Dedicated support',
      'Custom analytics',
      'Unlimited users',
      'Advanced automation',
      'Custom integrations',
      'SLA guarantee',
      'Dedicated IP',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const Pricing = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms for glow orbs
  const orb1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const orb1X = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const orb2X = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const orb3Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.2, 0.95]);

  return (
    <section id="pricing" ref={sectionRef} className="py-32 relative overflow-hidden bg-gradient-to-b from-white via-blue-50/20 to-white">
      {/* Background Elements with Parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          style={{ y: orb1Y, x: orb1X }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-blue-200/15 to-cyan-200/10 rounded-full blur-3xl" 
        />
        <motion.div 
          style={{ y: orb2Y, x: orb2X }}
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gradient-to-br from-purple-200/12 to-pink-200/8 rounded-full blur-3xl" 
        />
        <motion.div 
          style={{ y: orb3Y, scale: orb3Scale }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-blue-100/10 to-cyan-100/5 rounded-full blur-3xl" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-blue-600 mb-4 tracking-widest uppercase">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6 leading-tight">
            Simple, transparent
            <br />
            <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600">
              pricing
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose the plan that's right for your business. All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="relative group cursor-pointer"
            >
              {/* Glow effect on hover */}
              <div 
                className={`absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl ${
                  tier.popular 
                    ? 'bg-gradient-to-br from-blue-400/30 to-cyan-400/20' 
                    : 'bg-gradient-to-br from-blue-200/20 to-cyan-200/15'
                }`} 
              />
              
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-glow px-4 py-1.5 border-0">
                    <Sparkles className="w-3 h-3 mr-1.5" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <Card
                className={`relative h-full flex flex-col transition-all duration-300 ${
                  tier.popular
                    ? 'bg-white border-2 border-blue-200/50 shadow-medium group-hover:border-blue-300 group-hover:shadow-large'
                    : 'bg-white border border-blue-100/50 shadow-soft group-hover:border-blue-200 group-hover:shadow-medium'
                }`}
              >
                <CardHeader className="text-center pb-6 pt-8">
                  <CardTitle className="text-2xl font-bold text-foreground mb-4">
                    {tier.name}
                  </CardTitle>
                  <div className="mt-4 mb-2">
                    <span className="text-5xl font-bold text-foreground">{tier.price}</span>
                    {tier.period && (
                      <span className="text-muted-foreground text-lg ml-1">{tier.period}</span>
                    )}
                  </div>
                  <CardDescription className="mt-4 text-base">
                    {tier.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 px-6">
                  <ul className="space-y-4">
                    {tier.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.1 + i * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mt-0.5 shadow-sm">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-muted-foreground leading-relaxed">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-6 px-6 pb-8">
                  <Button
                    variant={tier.popular ? 'hero' : 'heroOutline'}
                    className="w-full shadow-glow hover:shadow-glow-strong"
                    size="lg"
                  >
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-12"
        >
          All plans include SSL security, 99.9% uptime guarantee, and GDPR compliance.
        </motion.p>
      </div>
    </section>
  );
};

export default Pricing;
