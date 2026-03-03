import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import servicesImg from "@/assets/services-media.jpg";
import dataImg from "@/assets/data-driven.jpg";
import printImg from "@/assets/print-media.jpg";

const showcaseItems = [
  {
    image: servicesImg,
    label: "Digital Media Production",
    title: "World-Class Content at Scale",
    description: "Over a decade of digital media innovation, rich publications and meaningful partnerships that nurture brands across the globe.",
  },
  {
    image: dataImg,
    label: "Data Intelligence",
    title: "AI-Powered Strategy",
    description: "Leveraging ProsperAI™ and advanced analytics to deliver culturally relevant content with measurable impact.",
  },
  {
    image: printImg,
    label: "Print & Publishing",
    title: "Premium Editorial Excellence",
    description: "Prospertere Magazine™ and our portfolio of luxury publications redefine print media for the modern era.",
  },
];

const ShowcaseSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="showcase" ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        <motion.div style={{ y }} className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-neon-blue/3 rounded-full blur-[150px]" />
        <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }} className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] bg-neon-purple/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="text-center mb-20">
          <SectionHeader />
        </div>

        <div className="space-y-32 max-w-6xl mx-auto">
          {showcaseItems.map((item, index) => (
            <ShowcaseItem key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

function SectionHeader() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref}>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-sm uppercase tracking-[0.3em] text-primary font-body mb-4"
      >
        Showcase
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold"
      >
        The NYMG <span className="gradient-text">Experience</span>
      </motion.h2>
    </div>
  );
}

function ShowcaseItem({ item, index }: { item: typeof showcaseItems[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}
    >
      <motion.div
        initial={{ opacity: 0, x: isEven ? -60 : 60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className="lg:w-1/2"
      >
        <div className="relative rounded-2xl overflow-hidden group">
          <img
            src={item.image}
            alt={item.title}
            className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          <div className="absolute inset-0 border border-glass-border/20 rounded-2xl" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: isEven ? 60 : -60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="lg:w-1/2"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-body mb-3">{item.label}</p>
        <h3 className="text-3xl md:text-4xl font-display font-bold mb-5">{item.title}</h3>
        <p className="text-muted-foreground font-body leading-relaxed text-lg">{item.description}</p>
      </motion.div>
    </motion.div>
  );
}

export default ShowcaseSection;
