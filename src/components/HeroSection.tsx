import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={stitchingVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container mx-auto px-6 text-center">
          <p className="animate-fade-up text-sm tracking-[0.4em] uppercase text-primary mb-6 font-body">
            Est. 1987 · Bespoke Tailoring
          </p>
          <h1 className="animate-fade-up-delay-1 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            <span className="gold-gradient-text">AURELIAN</span>
          </h1>
          <p className="animate-fade-up-delay-2 font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Where heritage craftsmanship meets contemporary elegance. Every stitch tells a story of uncompromising quality.
          </p>
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/about">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary animate-pulse" />
      </div>
    </section>
  );
};

export default HeroSection;
