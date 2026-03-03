import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import aboutTeam from "@/assets/about-team.jpg";
import partnershipsImg from "@/assets/partnerships.jpg";

const AboutSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const isInView1 = useInView(ref1, { once: true, margin: "-100px" });
  const isInView2 = useInView(ref2, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* Parallax background shapes */}
      <motion.div style={{ y: bgY }} className="absolute top-20 right-0 w-[500px] h-[500px] bg-neon-blue/2 rounded-full blur-[200px] pointer-events-none" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 30]) }} className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-purple/2 rounded-full blur-[180px] pointer-events-none" />

      <div className="section-padding">
        {/* Block 1: Our Team */}
        <div ref={ref1} className="flex flex-col lg:flex-row gap-16 items-center mb-32 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView1 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="lg:w-1/2"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-body mb-4">Who We Are</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              At the New York Media Group we're deeply proud of our people. We create disruptive content at scale and distribute world-class digital media and marketing strategies.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Our team is built around a single, disciplined philosophy: meaningful growth is not accidental, and it is never vague. Every initiative is grounded in measurable objectives, defined milestones, and a date-driven roadmap.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView1 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img src={aboutTeam} alt="NYMG Team" className="w-full aspect-[16/10] object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              <div className="absolute inset-0 border border-glass-border/20 rounded-2xl" />
            </div>
          </motion.div>
        </div>

        {/* Block 2: Partnerships */}
        <div ref={ref2} className="flex flex-col lg:flex-row-reverse gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView2 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="lg:w-1/2"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-body mb-4">Collaboration</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Data-Driven <span className="gradient-text">Partnerships</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              Data-driven partnerships are at the core of how we create sustainable, mutual growth. We approach every partnership as a shared performance ecosystem.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Our process begins with deep analysis of data across brand performance, audience behavior, market conditions, and historical results — ensuring outcomes are trackable from day one.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView2 ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img src={partnershipsImg} alt="Data-Driven Partnerships" className="w-full aspect-square object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              <div className="absolute inset-0 border border-glass-border/20 rounded-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
