import { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { motion } from "framer-motion";

interface ProductGridProps {
  products: Product[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-2 gap-x-4 gap-y-12 px-6 py-8 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto"
    >
      {products.map((product, index) => (
        <motion.div key={product.id} variants={item}>
          <ProductCard
            product={product}
            priority={index < 4}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

