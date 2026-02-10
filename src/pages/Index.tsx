import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Scissors, Gem, Ruler } from "lucide-react";

const Index = () => {
  const { data: products = [] } = useQuery({
    queryKey: ["products-featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id, name, price, image_url, category")
        .order("created_at", { ascending: false })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  const craftsmanship = [
    { icon: Scissors, title: "Hand-Stitched", desc: "Every seam crafted with meticulous attention to detail by master artisans" },
    { icon: Gem, title: "Premium Fabrics", desc: "Sourced from the finest mills across Italy, England, and Japan" },
    { icon: Ruler, title: "Bespoke Fit", desc: "Tailored to your unique measurements for an impeccable silhouette" },
  ];

  return (
    <>
      <HeroSection />

      {/* Divider */}
      <div className="section-divider" />

      <FeaturedProducts products={products} />

      {/* Divider */}
      <div className="section-divider" />

      {/* Craftsmanship Banner */}
      <section className="py-28 bg-background relative overflow-hidden particle-bg">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Why Choose Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              The SMB Counture Difference
            </h2>
            <div className="h-px w-24 mx-auto gold-line" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {craftsmanship.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-primary/20 flex items-center justify-center group-hover:border-primary/50 transition-all duration-500 group-hover:shadow-[0_0_30px_hsla(40,55%,50%,0.15)]">
                  <item.icon className="text-primary" size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / Quote Section */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 particle-bg" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="font-display text-6xl text-primary/20 mb-4">"</div>
            <p className="font-display text-2xl md:text-3xl italic text-foreground/80 leading-relaxed mb-6">
              Fashion fades, only style remains the same
            </p>
            <div className="h-px w-16 mx-auto mb-4 gold-line" />
            <p className="text-primary tracking-[0.3em] uppercase text-sm">Coco Chanel</p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
