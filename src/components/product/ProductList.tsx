"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { Category } from "@/types/product";
import { ProductCard } from "./ProductCard";

const ProductList = () => {
  const [activeTab, setActiveTab] = useState<Category>("savory");

  return (
    <section id="products" className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">
            Избранное из Сада
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto mb-10 text-lg">
            Готовите ли вы идеальную воскресную пасту или утренний тост, наши
            продукты, созданные небольшими партиями, подарят вам вкус настоящей
            свежести.
          </p>

          {/* Tab Toggle */}
          <div className="inline-flex bg-stone-100 p-1.5 rounded-full relative shadow-inner">
            <motion.div
              className="absolute top-1.5 bottom-1.5 rounded-full bg-white shadow-sm z-0"
              layoutId="activeTab"
              initial={false}
              animate={{
                left: activeTab === "savory" ? "6px" : "50%",
                width: "calc(50% - 9px)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button
              onClick={() => setActiveTab("savory")}
              className={`relative z-10 px-8 py-2.5 rounded-full font-medium transition-colors ${activeTab === "savory" ? "text-stone-900" : "text-stone-500"}`}
            >
              Пряные Соусы
            </button>
            <button
              onClick={() => setActiveTab("sweet")}
              className={`relative z-10 px-8 py-2.5 rounded-full font-medium transition-colors ${activeTab === "sweet" ? "text-stone-900" : "text-stone-500"}`}
            >
              Сладкие Джемы
            </button>
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {PRODUCTS[activeTab].map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductList;
