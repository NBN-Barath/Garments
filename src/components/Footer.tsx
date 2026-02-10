import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card py-16 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px gold-line" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          <div>
            <h3 className="font-display text-2xl font-bold gold-shimmer-text mb-4">SMB COUNTURE WORLD</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Crafting timeless garments with precision tailoring and the finest fabrics since 1987.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { to: "/", label: "Home" },
                { to: "/products", label: "Collection" },
                { to: "/about", label: "About Us" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-muted-foreground text-sm hover:text-primary transition-colors duration-300 hover:translate-x-1 transform inline-block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-muted-foreground text-sm">
              <p>info@smbcountureworld.com</p>
              <p>+1 (555) 123-4567</p>
              <p>123 Fashion Ave, New York, NY</p>
            </div>
          </div>
        </motion.div>
        <div className="mt-12 pt-8 border-t border-border/50 text-center">
          <p className="text-muted-foreground text-xs tracking-widest uppercase">
            © 2026 SMB Counture World. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
