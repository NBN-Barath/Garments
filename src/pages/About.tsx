import { motion } from "framer-motion";

const shareholders = [
  {
    name: "Alexander Voss",
    role: "Founder & Creative Director",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Isabella Chen",
    role: "Chief Executive Officer",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Marcus Laurent",
    role: "Head of Design",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
];

const About = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Hero */}
      <section className="py-24 relative overflow-hidden particle-bg">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Story</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4">
              About <span className="gold-shimmer-text">SMB Counture World</span>
            </h1>
            <div className="h-px w-24 mx-auto mb-8 gold-line" />
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Founded in 1987, SMB Counture World was born from a passion for impeccable tailoring and timeless style.
              What began as a small atelier in the heart of New York has grown into a distinguished fashion house,
              renowned for its commitment to quality craftsmanship and elegant design.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Mission */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Mission</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The Art of <span className="gold-gradient-text">Tailoring</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe that every garment should be a masterpiece. Our master tailors bring decades
                of experience to every piece, ensuring that each stitch reflects our unwavering dedication
                to excellence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From selecting the finest fabrics from Italian and English mills to the final pressing,
                every step in our process is guided by tradition and refined by innovation.
              </p>
            </motion.div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { num: "37+", label: "Years of Excellence" },
                { num: "50K+", label: "Garments Crafted" },
                { num: "100%", label: "Hand-Finished" },
                { num: "20+", label: "Master Tailors" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-card-hover rounded-lg p-6 text-center"
                >
                  <p className="font-display text-3xl font-bold gold-shimmer-text">{stat.num}</p>
                  <p className="text-muted-foreground text-xs tracking-wider uppercase mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Shareholders */}
      <section className="py-24 particle-bg">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Leadership</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">Our Team</h2>
            <div className="h-px w-24 mx-auto gold-line" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {shareholders.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group text-center"
              >
                <div className="relative w-52 h-52 mx-auto mb-6">
                  {/* Animated ring */}
                  <div className="absolute inset-0 rounded-full border border-primary/20 group-hover:border-primary/50 transition-all duration-700 group-hover:scale-110" />
                  <div className="absolute inset-2 rounded-full overflow-hidden">
                    <img
                      src={person.photo}
                      alt={person.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: '0 0 40px hsla(40, 55%, 50%, 0.2)' }} />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{person.name}</h3>
                <p className="text-primary/70 text-sm tracking-wider mt-1">{person.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
