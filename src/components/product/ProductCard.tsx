// "use client";

// import React from "react";
// import { Heart } from "lucide-react";
// import { motion } from "framer-motion";
// import { Product } from "@/types/product";

// interface ProductCardProps {
//   product: Product;
// }

// export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, scale: 0.9 }}
//       whileInView={{ opacity: 1, scale: 1 }}
//       viewport={{ once: true }}
//       whileHover={{ y: -8 }}
//       transition={{ type: "spring", stiffness: 300 }}
//       className={`group relative rounded-3xl overflow-hidden ${product.color} p-6 h-full flex flex-col transition-shadow hover:shadow-xl`}
//     >
//       <div className="flex justify-between items-start mb-6">
//         <span
//           className={`text-xs font-bold uppercase tracking-wider ${product.accent} bg-white px-3 py-1 rounded-full shadow-sm`}
//         >
//           В наличии
//         </span>
//         <div className="bg-white p-2 rounded-full shadow-sm text-stone-400">
//           <Heart size={18} />
//         </div>
//       </div>

//       <div className="flex-grow flex flex-col items-center text-center pb-6">
//         <div
//           className={`w-40 h-40 rounded-full ${product.btn} bg-opacity-10 mb-6 flex items-center justify-center text-6xl shadow-inner`}
//         >
//           {product.img === "tomato" && "🍅"}
//           {product.img === "chili" && "🌶️"}
//           {product.img === "garlic" && "🧄"}
//           {product.img === "berry" && "🍓"}
//           {product.img === "apricot" && "🍑"}
//           {product.img === "blackberry" && "🍇"}
//         </div>

//         <h3 className="font-serif text-2xl text-stone-900 font-bold mb-2 group-hover:text-opacity-80 transition-all">
//           {product.name}
//         </h3>
//         <p className="text-stone-600 text-sm mb-4">{product.tagline}</p>
//         <div className="text-xl font-bold text-stone-900">
//           ₽{product.price.toFixed(2)}
//         </div>
//       </div>
//     </motion.div>
//   );
// };
"use client";
import React from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  imageBase: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  imageBase,
}) => {
  console.log(imageBase);
  console.log(`${imageBase}/${product.img}.jpg`);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`group relative rounded-3xl overflow-hidden ${product.color} p-6 h-full flex flex-col transition-shadow hover:shadow-xl`}
    >
      <div className="flex justify-between items-start mb-6">
        <span
          className={`text-xs font-bold uppercase tracking-wider ${product.accent} bg-white px-3 py-1 rounded-full shadow-sm`}
        >
          В наличии
        </span>
        <button className="bg-white p-2 rounded-full shadow-sm text-stone-400 hover:text-red-500 transition-colors">
          <Heart size={18} />
        </button>
      </div>

      <div className="flex-grow flex flex-col items-center text-center">
        {/* Product Image Container */}
        <div
          className={`w-56 h-56   bg-opacity-10 mb-6 flex items-center justify-center  relative`}
        >
          <img
            src={`${imageBase}/${product.img}.jpg`}
            alt={product.name}
            className="w-full h-56 object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
          />
        </div>

        <h3 className="font-serif text-2xl text-stone-900 font-bold mb-2 group-hover:text-opacity-80 transition-all">
          {product.name}
        </h3>
        <p className="text-stone-600 text-sm mb-4 line-clamp-2">
          {product.tagline}
        </p>
        <div className="text-xl font-bold text-stone-900 mb-6">
          ₽{product.price.toFixed(2)}
        </div>
      </div>

      {/* Desktop Hover Button */}
      {/* <button
        className={`hidden md:flex w-full py-3 rounded-xl text-white font-medium ${product.btn} transition-all transform active:scale-95 items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0`}
      >
        <ShoppingBag size={18} /> Купить
      </button> */}

      {/* Mobile Always-Visible Button */}
      {/* <button
        className={`md:hidden w-full py-3 rounded-xl text-white font-medium ${product.btn} mt-auto flex items-center justify-center gap-2`}
      >
        <ShoppingBag size={18} /> Купить
      </button> */}
    </motion.div>
  );
};
