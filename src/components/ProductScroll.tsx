"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { ShoppingBag, Eye } from "lucide-react";

const products = [
  {
    id: 1,
    name: "San Marzano Basil",
    type: "Tomato Sauce",
    price: "$12.00",
    color: "bg-[#F4EBE8]",
    img: "https://images.unsplash.com/photo-1600423115367-87ea792823a8?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sicilian Lemon Fig",
    type: "Fruit Jam",
    price: "$14.00",
    color: "bg-[#FDFBD4]",
    img: "https://images.unsplash.com/photo-1598511796318-7b825662b20f?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Spicy Arrabbiata",
    type: "Tomato Sauce",
    price: "$12.50",
    color: "bg-[#F8E1DB]",
    img: "https://images.unsplash.com/photo-1599309623724-5d9c086d3701?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Wild Berry Reserve",
    type: "Fruit Jam",
    price: "$16.00",
    color: "bg-[#ECEAF6]",
    img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Tuscan Herb",
    type: "Pesto",
    price: "$15.00",
    color: "bg-[#E6F0E4]",
    img: "https://images.unsplash.com/photo-1599309623724-5d9c086d3701?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Apricot Honey",
    type: "Fruit Jam",
    price: "$13.50",
    color: "bg-[#FFF4E0]",
    img: "https://images.unsplash.com/photo-1598511796318-7b825662b20f?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Truffle Olive",
    type: "Spread",
    price: "$18.50",
    color: "bg-[#EAEAEA]",
    img: "https://images.unsplash.com/photo-1599309623724-5d9c086d3701?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Chili Honey",
    type: "Condiment",
    price: "$11.00",
    color: "bg-[#FFF0E0]",
    img: "https://images.unsplash.com/photo-1598511796318-7b825662b20f?q=80&w=600&auto=format&fit=crop",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ProductScroll() {
  return (
    <section className="py-24 md:py-32 container mx-auto px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-4 px-2">
        <div>
          <h2 className="text-3xl md:text-5xl font-serif mb-3 md:mb-4">
            Curated Harvest
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-sm">
            Small batches released weekly. Once they are gone, you have to wait
            for the next harvest.
          </p>
        </div>

        <button className="hidden md:flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-brand-red transition-colors">
          View All Products <span className="text-lg">→</span>
        </button>
      </div>

      {/* THE GRID LAYOUT LOGIC:
         grid-cols-2       -> iPhone 14 Pro Max (Mobile)
         md:grid-cols-3    -> iPad Pro (Tablet)
         lg:grid-cols-4    -> Laptop 14"-16"
         2xl:grid-cols-5   -> Above 16" (Large Screens)
      */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-6 lg:gap-8"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>

      {/* Mobile "View All" Button */}
      <div className="mt-12 flex justify-center md:hidden">
        <button className="border border-brand-dark/20 px-8 py-3 rounded-full text-sm font-medium">
          View All Products
        </button>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: any }) {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative cursor-pointer"
    >
      {/* Image Container - Adjusted Height for Mobile */}
      <div
        className={`relative h-[220px] md:h-[350px] lg:h-[400px] w-full ${product.color} rounded-2xl md:rounded-[2rem] overflow-hidden transition-all duration-500`}
      >
        {/* Product Info (Top) - Smaller text on mobile */}
        <div className="absolute top-3 left-3 right-3 md:top-6 md:left-6 md:right-6 flex justify-between items-start z-10 opacity-70 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">
            {product.type}
          </span>
          <span className="text-xs md:text-base font-serif font-medium">
            {product.price}
          </span>
        </div>

        {/* Product Image */}
        <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8">
          <motion.div
            className="relative w-full h-full"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Image
              src={product.img}
              alt={product.name}
              fill
              className="object-contain drop-shadow-lg transition-all duration-500 group-hover:drop-shadow-2xl"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          </motion.div>
        </div>

        {/* Hover Actions - Hidden on small mobile to avoid covering image, visible on desktop hover */}
        <div className="hidden md:block absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 flex gap-2 shadow-lg border border-white/50">
            <button className="flex-1 bg-brand-dark text-white py-3 rounded-lg text-sm font-medium hover:bg-brand-red transition-colors flex items-center justify-center gap-2">
              <ShoppingBag size={16} /> Add
            </button>
            <button className="px-4 py-3 bg-transparent hover:bg-black/5 rounded-lg transition-colors border border-black/5">
              <Eye size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Title (Bottom) - Adjusted text size */}
      <div className="mt-3 md:mt-4 text-center px-1">
        <h3 className="text-sm md:text-2xl font-serif text-brand-dark group-hover:text-brand-red transition-colors duration-300 leading-tight">
          {product.name}
        </h3>
        {/* Mobile only add button (simple text) */}
        <div className="md:hidden mt-2">
          <span className="text-[10px] uppercase font-bold text-brand-dark/50 border border-brand-dark/10 px-2 py-1 rounded-md">
            Add +
          </span>
        </div>
      </div>
    </motion.div>
  );
}
