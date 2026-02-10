import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-2xl font-bold gold-gradient-text mb-4">AURELIAN</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Crafting timeless garments with precision tailoring and the finest fabrics since 1987.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground text-sm hover:text-primary transition-colors">Home</Link>
              <Link to="/products" className="text-muted-foreground text-sm hover:text-primary transition-colors">Collection</Link>
              <Link to="/about" className="text-muted-foreground text-sm hover:text-primary transition-colors">About Us</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-muted-foreground text-sm">
              <p>info@aurelian.com</p>
              <p>+1 (555) 123-4567</p>
              <p>123 Fashion Ave, New York, NY</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-xs tracking-widest uppercase">
            © 2026 Aurelian. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
