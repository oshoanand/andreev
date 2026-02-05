"use client";
import { motion, Variants } from "framer-motion"; //
import { FEATURES } from "@/data/features";
// import { Leaf, Award, Timer, HeartHandshake } from "lucide-react";

// const reasons = [
//   {
//     icon: Leaf,
//     title: "Regenerative Farming",
//     desc: "We don't just take from the soil; we heal it. Our tomatoes and fruits are grown using methods that restore soil biodiversity.",
//   },
//   {
//     icon: Timer,
//     title: "Harvested at Peak",
//     desc: "We don't pick green. Fruit is harvested within the 'Golden Hour' of peak ripeness and jarred within 24 hours.",
//   },
//   {
//     icon: Award,
//     title: "Small Batch Craft",
//     desc: "Mass production kills flavor. We cook in copper kettles in batches no larger than 50 jars to ensure perfect consistency.",
//   },
//   {
//     icon: HeartHandshake,
//     title: "Transparent Sourcing",
//     desc: "Scan the QR code on any jar to meet the specific farmer who grew the ingredients inside your product.",
//   },
// ];

// // 2. Explicitly type these objects as 'Variants'
// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//     },
//   },
// };

// const itemVariants: Variants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
//   },
// };

// export default function WhyUs() {
//   return (
//     <section className="py-24 relative overflow-hidden">
//       <div className="container mx-auto px-6">
//         {/* Section Header */}
//         <div className="text-center max-w-2xl mx-auto mb-20">
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-4xl md:text-5xl font-serif mb-6"
//           >
//             Why connoisseurs choose{" "}
//             <span className="text-brand-red italic">Saporito</span>.
//           </motion.h2>
//           <motion.p
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//             className="text-gray-600 leading-relaxed"
//           >
//             In a world of industrial additives, we are a return to the old ways.
//             Simple ingredients, infinite patience, and zero compromises.
//           </motion.p>
//         </div>

//         {/* Grid Layout */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-100px" }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
//         >
//           {reasons.map((item, index) => (
//             <motion.div
//               key={index}
//               variants={itemVariants}
//               whileHover={{ y: -5 }}
//               className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/40 hover:border-brand-red/30 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-brand-red/5"
//             >
//               <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-red group-hover:text-white transition-all duration-300 text-brand-dark">
//                 <item.icon size={24} strokeWidth={1.5} />
//               </div>

//               <h3 className="text-xl font-serif font-bold mb-3 text-brand-dark">
//                 {item.title}
//               </h3>

//               <p className="text-sm text-gray-600 leading-relaxed opacity-80 group-hover:opacity-100">
//                 {item.desc}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// export default function WhyUs() {
//   return (
//     // bg-white matches the bottom of the Hero gradient
//     <section id="why-us" className="py-20 bg-white relative z-20">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
//               Why Choose Us?
//             </h2>
//             <p className="text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed">
//               We believe that great food starts with great ingredients. That's
//               why we never cut corners.
//             </p>
//           </motion.div>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {FEATURES.map((feature, idx) => (
//             <motion.div
//               key={feature.id}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: idx * 0.1 }}
//               className="group bg-stone-50 p-8 rounded-3xl text-center hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-stone-100"
//             >
//               <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md transition-shadow">
//                 {feature.icon}
//               </div>
//               <h3 className="text-xl font-bold text-stone-900 mb-3">
//                 {feature.title}
//               </h3>
//               <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

export default function WhyUs() {
  return (
    // bg-white matches the bottom of the Hero gradient
    <section id="why-us" className="py-20 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
              Почему выбирают нас?
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Мы убеждены, что вкусная еда начинается с безупречных
              ингредиентов. Именно поэтому мы никогда не экономим на качестве.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group bg-stone-50 p-8 rounded-3xl text-center hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300  ${feature.borderClass}`}
            >
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md transition-shadow">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
