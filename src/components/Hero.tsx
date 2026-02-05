"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, ArrowRight, Sun, Award } from "lucide-react";
import { HERO_SLIDES } from "@/data/hero";
// import Link from "next/link";

// export default function Hero() {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, []);

//   const slide = HERO_SLIDES[currentSlide];

//   return (
//     <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden">
//       {/* Seamless Background Gradient:
//          Starts with the brand cream color (#FFF9F5), stays solid for 70%,
//          then fades smoothly into white to match the next section.
//       */}
//       <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9F5] via-[#FFF9F5] via-70% to-white z-0" />

//       {/* Decorative Blobs */}
//       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none z-0" />
//       <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-100/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none z-0" />

//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
//         {/* Left Content */}
//         <div className="space-y-8 order-2 md:order-1">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-red-100 text-red-700 text-sm font-semibold tracking-wide mb-6 shadow-sm">
//               100% Organic & Hand-Crafted
//             </span>
//             <h1 className="text-5xl md:text-7xl font-serif font-bold text-stone-900 leading-[1.1] tracking-tight">
//               Bottling the <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
//                 Taste of Summer
//               </span>
//             </h1>
//             <p className="text-lg text-stone-600 mt-6 max-w-lg leading-relaxed">
//               From sun-drenched tomatoes to wild-harvested berries. We bring
//               artisanal, preservative-free flavors from our farm directly to
//               your pantry.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="flex flex-wrap items-center gap-3 pt-2"
//           >
//             <div className="flex items-center gap-2 bg-white border border-green-200 px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800">
//               <Leaf size={16} className="text-green-600" /> Organic
//             </div>
//             <div className="flex items-center gap-2 bg-white border border-orange-200 px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800">
//               <Sun size={16} className="text-orange-500" /> Vine-Ripened
//             </div>
//             <div className="flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800">
//               <Award size={16} className="text-purple-600" /> Artisan Made
//             </div>
//           </motion.div>
//         </div>

//         {/* Right Visual */}
//         <div className="relative h-[500px] flex items-center justify-center order-1 md:order-2">
//           {/* Abstract visual composition */}
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
//             className="absolute w-[400px] h-[400px] border border-dashed border-stone-300 rounded-full opacity-60"
//           />

//           {/* Carousel Card Wrapper */}
//           <div className="relative z-10 w-64 h-80 transform rotate-3">
//             <AnimatePresence mode="popLayout">
//               <motion.div
//                 key={slide.id}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 1.1 }}
//                 transition={{ duration: 0.6 }}
//                 className={`absolute inset-0 ${slide.bg} rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden`}
//               >
//                 <div className="absolute inset-2 border-2 border-white/20 rounded-2xl z-20 pointer-events-none" />
//                 <img
//                   src={slide.image}
//                   alt={slide.alt}
//                   className="w-full h-full object-cover"
//                 />
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           {/* Floating Ingredients */}
//           <AnimatePresence mode="popLayout">
//             <motion.div
//               key={`ing1-${slide.id}`}
//               initial={{ opacity: 0, scale: 0 }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//                 y: [-10, 10, -10],
//               }}
//               exit={{ opacity: 0, scale: 0 }}
//               transition={{
//                 opacity: { duration: 0.4 },
//                 y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
//               }}
//               className="absolute top-20 right-10 bg-white p-4 rounded-2xl shadow-xl z-20"
//             >
//               <span className="text-2xl">{slide.ingredients[0]}</span>
//             </motion.div>

//             <motion.div
//               key={`ing2-${slide.id}`}
//               initial={{ opacity: 0, scale: 0 }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//                 y: [10, -10, 10],
//               }}
//               exit={{ opacity: 0, scale: 0 }}
//               transition={{
//                 opacity: { duration: 0.4, delay: 0.1 },
//                 y: {
//                   duration: 5,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                   delay: 1,
//                 },
//               }}
//               className="absolute bottom-32 left-10 bg-white p-4 rounded-2xl shadow-xl z-20"
//             >
//               <span className="text-2xl">{slide.ingredients[1]}</span>
//             </motion.div>

//             <motion.div
//               key={`ing3-${slide.id}`}
//               initial={{ opacity: 0, scale: 0 }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//                 y: [-15, 15, -15],
//               }}
//               exit={{ opacity: 0, scale: 0 }}
//               transition={{
//                 opacity: { duration: 0.4, delay: 0.2 },
//                 y: {
//                   duration: 6,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                   delay: 0.5,
//                 },
//               }}
//               className="absolute bottom-10 right-20 bg-white p-4 rounded-2xl shadow-xl z-20"
//             >
//               <span className="text-2xl">{slide.ingredients[2]}</span>
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>

//       {/* Bottom Fade Overlay
//         Ensures a 100% smooth transition to white even if content stretches
//       */}
//       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
//     </section>
//   );
// }

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden">
      {/* Seamless Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9F5] via-[#FFF9F5] via-70% to-white z-0" />

      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-100/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
        {/* Left Content */}
        <div className="space-y-8 order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-green-100 text-green-700 text-sm font-semibold tracking-wide mb-6 shadow-sm">
              100% Натуральный Продукт
            </span>
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500 leading-[1.1] tracking-tight text-4xl md:text-4xl font-serif font-bold  ">
              Свежие Вкусно и Здоровый
            </h1>
            <p className="text-lg text-stone-600 mt-6 max-w-lg leading-relaxed font-medium">
              От согретых солнцем томатов до диких лесных ягод. Мы создаем
              натуральные продукты без консервантов и доставляем их с нашей
              фермы прямо к вашему столу.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#products"
              className="px-8 py-4 bg-red-600 text-white rounded-full font-medium hover:bg-red-700 transition-all hover:shadow-lg hover:shadow-red-200 flex items-center gap-2 group"
            >
              Перейти в каталог{" "}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <div className="flex items-center gap-2 bg-white border border-green-200 px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800">
              <Leaf size={16} className="text-green-600" /> 100% Органика
            </div>
            <div className="flex items-center gap-2 bg-white border border-orange-200 px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800">
              <Sun size={16} className="text-orange-500" /> Созрело на солнце
            </div>
            <div className="flex items-center gap-2 bg-white border border-purple-200 px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800">
              <Award size={16} className="text-purple-600" /> Ручная работа
            </div>
          </motion.div>
        </div>

        {/* Right Visual */}
        <div className="relative h-[500px] flex items-center justify-center order-1 md:order-2">
          {/* Abstract visual composition */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] border border-dashed border-stone-300 rounded-full opacity-60"
          />

          {/* Carousel Card Wrapper */}
          <div className="relative z-10 w-64 h-80 transform rotate-3">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className={`absolute inset-0 ${slide.bg} rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden`}
              >
                <div className="absolute inset-2 border-2 border-white/20 rounded-2xl z-20 pointer-events-none" />
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Floating Ingredients */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`ing1-${slide.id}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [-10, 10, -10],
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                opacity: { duration: 0.4 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute top-20 right-10 bg-white p-4 rounded-2xl shadow-xl z-20"
            >
              <span className="text-2xl">{slide.ingredients[0]}</span>
            </motion.div>

            <motion.div
              key={`ing2-${slide.id}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [10, -10, 10],
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                opacity: { duration: 0.4, delay: 0.1 },
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                },
              }}
              className="absolute bottom-32 left-10 bg-white p-4 rounded-2xl shadow-xl z-20"
            >
              <span className="text-2xl">{slide.ingredients[1]}</span>
            </motion.div>

            <motion.div
              key={`ing3-${slide.id}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [-15, 15, -15],
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{
                opacity: { duration: 0.4, delay: 0.2 },
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                },
              }}
              className="absolute bottom-10 right-20 bg-white p-4 rounded-2xl shadow-xl z-20"
            >
              <span className="text-2xl">{slide.ingredients[2]}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Fade Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
    </section>
  );
}
