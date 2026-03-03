import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="relative py-16 border-t border-glass-border/20">
      {/* Subtle particle dots */}
      <div className="absolute top-8 left-20 w-1 h-1 bg-primary/20 rounded-full animate-float" />
      <div className="absolute bottom-12 right-32 w-1 h-1 bg-neon-purple/20 rounded-full animate-float" style={{ animationDelay: "3s" }} />

      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <p className="font-display text-2xl font-bold gradient-text mb-2">NYMG</p>
            <p className="text-muted-foreground font-body text-sm">
              New York Media Group — 8411 Madison Avenue, New York, NY
            </p>
          </div>

          <div className="flex items-center gap-6">
            <motion.a
              href="https://www.instagram.com/prospertere"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-10 h-10 rounded-full border border-glass-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://www.x.com/newyorkmediagrp"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="w-10 h-10 rounded-full border border-glass-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 pt-8 border-t border-glass-border/10 text-center"
        >
          <p className="text-muted-foreground/60 font-body text-xs">
            Copyright © 2026 New York Media Group - NYMG - All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
