import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Megaphone, BarChart3, Handshake, Palette, MonitorPlay } from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "Digital Publishing",
    description: "Rich publications and meaningful editorial partnerships across digital platforms worldwide.",
  },
  {
    icon: Megaphone,
    title: "Brand Strategy",
    description: "Data-driven brand positioning with clear timelines, KPIs, and measurable growth outcomes.",
  },
  {
    icon: BarChart3,
    title: "Media Analytics",
    description: "Deep audience behavior analysis, market intelligence, and performance tracking systems.",
  },
  {
    icon: Handshake,
    title: "Brand Partnerships",
    description: "Long-standing partnerships built on consistency, integrity, and purpose-driven growth.",
  },
  {
    icon: Palette,
    title: "Print Media",
    description: "Premium magazines, newspapers, direct mail, and branded collateral for bricks-and-mortar presence.",
  },
  {
    icon: MonitorPlay,
    title: "Content Production",
    description: "World-class video, editorial, and multimedia content that informs, inspires and influences.",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className="glass-panel p-8 card-hover-tilt light-sweep group relative overflow-hidden"
    >
      {/* Gradient top accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="w-12 h-12 rounded-lg bg-neon-purple/10 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-500">
        <Icon className="w-6 h-6 text-neon-purple group-hover:text-primary transition-colors duration-500" />
      </div>

      <h3 className="text-lg font-display font-semibold mb-3 text-foreground">
        {service.title}
      </h3>

      <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="flex items-center gap-2 text-primary text-sm font-body opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
        <span>Learn more</span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Dark luxury overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />

      {/* Particle hints */}
      <div className="absolute top-20 right-20 w-1 h-1 bg-primary/40 rounded-full animate-float" />
      <div className="absolute bottom-40 left-32 w-1.5 h-1.5 bg-neon-purple/30 rounded-full animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 section-padding">
        <div ref={headerRef} className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.3em] text-primary font-body mb-4"
          >
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-muted-foreground font-body max-w-xl mx-auto"
          >
            Comprehensive media solutions designed to scale brands with creativity, data, and technology.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
