import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Zap, Target, TrendingUp, Shield } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Global Reach",
    description: "Operating across 4 continents with culturally relevant content that resonates worldwide.",
  },
  {
    icon: Zap,
    title: "Disruptive Content",
    description: "World-class digital media and marketing strategies that break through the noise.",
  },
  {
    icon: Target,
    title: "Data-Driven Strategy",
    description: "Every initiative grounded in measurable objectives with defined milestones and accountability.",
  },
  {
    icon: TrendingUp,
    title: "Predictable ROI",
    description: "Consistent, predictable returns through disciplined execution and date-driven roadmaps.",
  },
  {
    icon: Shield,
    title: "Brand Integrity",
    description: "Building brands that positively contribute to communities with principled decision-making.",
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
      className="glass-panel p-8 card-hover-tilt light-sweep group cursor-default"
      style={{ perspective: "1000px" }}
    >
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:animate-pulse-glow transition-all duration-500">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
        {feature.title}
      </h3>
      <p className="text-muted-foreground font-body text-sm leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
};

const PhilosophySection = () => {
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="philosophy" className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/3 rounded-full blur-[200px] pointer-events-none" />

      <div className="section-padding">
        <div ref={headerRef} className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.3em] text-primary font-body mb-4"
          >
            Our Philosophy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold"
          >
            Core <span className="gradient-text">Strengths</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
