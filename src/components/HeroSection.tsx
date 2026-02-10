import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import stitchingVideo from "@/assets/stitching-hero.mp4";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover scale-105"
      >
        <source src={stitchingVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-primary/10 rounded-full" style={{ animation: 'rotateSlow 30s linear infinite' }} />
      <div className="absolute bottom-32 right-16 w-20 h-20 border border-primary/5 rounded-full" style={{ animation: 'rotateSlow 20s linear infinite reverse' }} />
      <div className="absolute top-1/3 right-10 w-1 h-24 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/4 left-16 w-1 h-16 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-12 bg-primary/50" />
            <p className="text-sm tracking-[0.5em] uppercase text-primary font-body">
              Est. 1987 · Bespoke Tailoring
            </p>
            <div className="h-px w-12 bg-primary/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-4"
          >
            <span className="gold-shimmer-text">SMB COUNTURE WORLD</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="h-px w-48 mx-auto mb-8 gold-line"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="font-body text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Where heritage craftsmanship meets contemporary elegance. Every stitch tells a story of uncompromising quality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Button variant="hero" size="lg" asChild className="px-10 py-6 text-base">
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild className="px-10 py-6 text-base">
              <Link to="/about">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-primary/30 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary" style={{ animation: 'scrollDown 1.5s ease-in-out infinite' }} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
