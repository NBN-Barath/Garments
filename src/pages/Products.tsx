import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

const Products = () => {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Explore</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">Our Collection</h1>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card rounded-lg overflow-hidden animate-pulse">
                <div className="aspect-[3/4] bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-muted rounded w-1/3" />
                  <div className="h-5 bg-muted rounded w-2/3" />
                  <div className="h-4 bg-muted rounded w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-8xl opacity-10 text-foreground mb-4">A</p>
            <p className="text-muted-foreground text-lg">No products yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group glass-card rounded-lg overflow-hidden hover-gold-glow"
              >
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                      <span className="font-display text-6xl opacity-20">A</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  {product.category && (
                    <p className="text-xs tracking-widest uppercase text-primary mb-1">{product.category}</p>
                  )}
                  <h3 className="font-display text-lg font-semibold text-foreground">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-primary font-body font-semibold text-lg">${Number(product.price).toFixed(2)}</p>
                    {product.size && (
                      <span className="text-xs tracking-wider uppercase text-muted-foreground border border-border px-2 py-1 rounded">
                        {product.size}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
