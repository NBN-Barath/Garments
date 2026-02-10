import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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
      <section className="py-28 bg-card particle-bg relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Collection</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Featured Pieces</h2>
            <div className="h-px w-24 mx-auto mb-8 gold-line" />
            <p className="text-muted-foreground mb-10 max-w-md mx-auto">Our curated collection is coming soon. Stay tuned for exclusive pieces.</p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/products">View All</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-28 bg-card particle-bg relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body">Our Collection</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Featured Pieces</h2>
          <div className="h-px w-24 mx-auto gold-line" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group glass-card-hover rounded-lg overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden bg-muted relative">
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
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-5">
                {product.category && (
                  <p className="text-xs tracking-widest uppercase text-primary mb-1">{product.category}</p>
                )}
                <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{product.name}</h3>
                <p className="text-primary font-body font-semibold mt-1">${product.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-14"
        >
          <Button variant="heroOutline" size="lg" asChild>
            <Link to="/products">View Full Collection</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
