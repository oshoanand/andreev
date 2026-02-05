"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/layout/Footer";
import WhyUs from "@/components/home/WhyUs";
import ProductList from "@/components/product/ProductList";
import FloatingButtonForm from "@/components/FloatingButton";
import ContactInfo from "@/components/home/ContactInfo";

export default function Home() {
  return (
    <div className="font-sans antialiased text-stone-900 bg-white selection:bg-red-100 selection:text-red-900">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <ProductList />
        <ContactInfo />
      </main>
      <FloatingButtonForm />
      <Footer />
    </div>
  );
}

// export default function Home() {
//   return (
//     <main className="min-h-screen selection:bg-brand-red selection:text-white">
//       <Navbar />

//       <Hero />

//       {/* Visual Break / Marquee */}
//       <div className="w-full bg-brand-red text-white py-4 overflow-hidden">
//         <div className="flex whitespace-nowrap gap-12 animate-marquee font-serif italic text-2xl">
//           <span>No Preservatives</span> • <span>Sun-Ripened Tomatoes</span> •{" "}
//           <span>Hand-Picked Berries</span> • <span>Made in Italy</span> •{" "}
//           <span>No Preservatives</span> • <span>Sun-Ripened Tomatoes</span>
//         </div>
//       </div>

//       {/* Insert the new section here */}
//       <WhyUs />

//       <ProductScroll />

//       {/* Story Section */}
//       <section className="py-24 container mx-auto px-6">
//         <div className="bg-brand-dark text-brand-cream rounded-[2rem] p-12 md:p-24 relative overflow-hidden">
//           <div className="relative z-10 max-w-2xl">
//             <h2 className="text-4xl md:text-6xl font-serif mb-8">
//               From our soil <br /> to your table.
//             </h2>
//             <p className="text-lg opacity-80 mb-12 font-light leading-relaxed">
//               We believe that the best sauce requires only three things: perfect
//               soil, endless patience, and a grandmothers recipe. We farm our
//               ingredients using regenerative agriculture.
//             </p>
//             <button className="flex items-center gap-2 text-brand-red hover:text-white transition-colors">
//               Read our story <ArrowRight size={20} />
//             </button>
//           </div>

//           {/* Abstract bg element */}
//           <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
//         </div>
//       </section>

//       {/* Simple Footer */}
//       <footer className="py-12 border-t border-black/5 text-center">
//         <p className="font-serif text-2xl text-brand-dark mb-4">Saporito.</p>
//         <p className="text-sm opacity-50">
//           &copy; 2025 Saporito Foods. All rights reserved.
//         </p>
//       </footer>
//     </main>
//   );
// }
