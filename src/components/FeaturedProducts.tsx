import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  category: string | null;
}

const FeaturedProducts = ({ products }: { products: Product[] }) => {
  const featured = products.slice(0, 4);

  if (featured.length === 0) {
    return (
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Collection</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">Featured Pieces</h2>
          <p className="text-muted-foreground mb-10">Our curated collection is coming soon. Stay tuned.</p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/products">View All</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Collection</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Featured Pieces</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((product) => (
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
                <p className="text-primary font-body font-semibold mt-1">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="heroOutline" size="lg" asChild>
            <Link to="/products">View Full Collection</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
