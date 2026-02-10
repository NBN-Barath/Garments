import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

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

  return (
    <>
      <HeroSection />
      <FeaturedProducts products={products} />

      {/* Craftsmanship Banner */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { title: "Hand-Stitched", desc: "Every seam crafted with meticulous attention to detail" },
              { title: "Premium Fabrics", desc: "Sourced from the finest mills across Italy and England" },
              { title: "Bespoke Fit", desc: "Tailored to your unique measurements and preferences" },
            ].map((item) => (
              <div key={item.title} className="group">
                <div className="w-px h-12 bg-primary mx-auto mb-6 group-hover:h-16 transition-all duration-300" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
