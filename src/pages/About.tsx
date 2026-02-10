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
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Story</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-8">About Aurelian</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Founded in 1987, Aurelian was born from a passion for impeccable tailoring and timeless style.
            What began as a small atelier in the heart of New York has grown into a distinguished fashion house,
            renowned for its commitment to quality craftsmanship and elegant design.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Mission</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                The Art of Tailoring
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
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "37+", label: "Years of Excellence" },
                { num: "50K+", label: "Garments Crafted" },
                { num: "100%", label: "Hand-Finished" },
                { num: "20+", label: "Master Tailors" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-lg p-6 text-center hover-gold-glow">
                  <p className="font-display text-3xl font-bold gold-gradient-text">{stat.num}</p>
                  <p className="text-muted-foreground text-xs tracking-wider uppercase mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shareholders */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Leadership</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Our Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {shareholders.map((person) => (
              <div key={person.name} className="group text-center">
                <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-colors duration-300">
                  <img
                    src={person.photo}
                    alt={person.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">{person.name}</h3>
                <p className="text-primary text-sm tracking-wider mt-1">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
