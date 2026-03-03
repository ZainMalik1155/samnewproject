import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    quote: "Samuel, David and the NYMG team did a wonderful production for the re-launch of our Montana based brand Yellowstone Basin. Our event allowed us to connect with almost 70 partners and new friends, and the editorial process made us feel like you were truly part of our in-house team.",
    name: "Jennifer Richards",
    date: "January 2022",
    image: testimonial1,
  },
  {
    quote: "Thanks as always for just getting it! It's never easy to work in a new market, especially with the language barrier, you made it fun and easy!",
    name: "Ryan Mctaggart",
    date: "April 2024",
    image: testimonial2,
  },
  {
    quote: "Another year another MTE, a solid team and strategy, thank you for the collaboration. The results speak for themselves and the partnership continues to grow stronger.",
    name: "Carly Reasummand",
    date: "June 2025",
    image: testimonial3,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-100px" });

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-blue/3 rounded-full blur-[200px]" />

      <div className="relative z-10 section-padding">
        <div ref={headerRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-sm uppercase tracking-[0.3em] text-primary font-body mb-4"
          >
            What Partners Say
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold"
          >
            <span className="gradient-text">Testimonials</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-10 md:p-16 relative">
            {/* Glow behind active card */}
            <div className="absolute inset-0 rounded-2xl neon-glow opacity-20" />

            <Quote className="w-10 h-10 text-primary/30 mb-8" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-lg md:text-xl text-foreground/90 font-body leading-relaxed mb-10">
                  "{testimonials[current].quote}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div>
                    <p className="font-display font-semibold text-foreground">{testimonials[current].name}</p>
                    <p className="text-sm text-muted-foreground font-body">{testimonials[current].date}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex gap-3 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-glass-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-glass-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2 ml-4">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
