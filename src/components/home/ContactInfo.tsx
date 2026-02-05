"use client";
import { motion } from "framer-motion";
import { Building2, User, Phone, Mail } from "lucide-react";

export default function ContactInfo() {
  return (
    <section
      id="contact"
      className="py-24 bg-stone-900 text-stone-300 relative overflow-hidden"
    >
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-red-500 font-bold tracking-widest uppercase text-sm">
              Контакты
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white leading-tight">
              Давайте создадим что-то <br />
              <span className="italic text-stone-500">вкусное вместе.</span>
            </h2>
            <p className=" text-sm md:text-md text-stone-400 leading-relaxed max-w-md">
              Ищете ли вы оптовые поставки или у вас просто есть вопрос о нашем
              урожае, наша команда готова помочь.
            </p>
          </motion.div>

          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-stone-800/50 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-stone-700 shadow-2xl"
          >
            <div className="space-y-8">
              {/* Company & Person */}
              <div className="flex items-start gap-4 pb-8 border-b border-stone-700">
                <div className="bg-stone-700/50 p-3 rounded-xl text-red-500">
                  <Building2 size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Harvest & Hearth
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-stone-400">
                    <User size={16} />
                    <span>Андреев Илья, Основатель</span>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="bg-stone-700/30 p-3 rounded-full group-hover:bg-red-500/10 group-hover:text-red-500 transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 uppercase tracking-wide font-bold">
                      Телефон
                    </p>
                    <p className="text-white font-medium">+7 (999) 999-9999</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="bg-stone-700/30 p-3 rounded-full group-hover:bg-red-500/10 group-hover:text-red-500 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 uppercase tracking-wide font-bold">
                      Email
                    </p>
                    <p className="text-white font-medium">
                      hello@harvesthearth.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
