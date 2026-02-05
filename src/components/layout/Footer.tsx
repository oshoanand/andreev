"use client";

import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className=" bg-stone-900 border-t border-stone-100 ">
      {/* <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-serif font-bold text-stone-900 tracking-tight cursor-pointer mb-6">
            Harvest <span className="text-red-600">&</span> Hearth
          </div>
          <p className="text-stone-500 text-sm leading-relaxed">
            Натуральные фермерские продукты ручной работы, созданные с любовью из
            лучших органических ингредиентов.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 mb-4">Магазин</h4>
          <ul className="space-y-2 text-stone-500 text-sm">
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Все продукты
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Соусы
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Джемы и варенье
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Подарочные наборы
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 mb-4">Компания</h4>
          <ul className="space-y-2 text-stone-500 text-sm">
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                О нас
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Экологичность
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Контакты
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-600 transition-colors">
                Опт
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-stone-900 mb-4">Будьте в курсе</h4>
          <div className="flex gap-2 mb-4">
            <input
              type="email"
              placeholder="Email"
              className="bg-stone-50 border border-stone-200 px-4 py-2 rounded-lg text-sm flex-grow outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
            />
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors font-medium">
              ОК
            </button>
          </div>
          <div className="flex gap-4 text-stone-400">
            <Instagram
              size={20}
              className="hover:text-red-600 cursor-pointer transition-colors"
            />
            <Twitter
              size={20}
              className="hover:text-red-600 cursor-pointer transition-colors"
            />
            <Facebook
              size={20}
              className="hover:text-red-600 cursor-pointer transition-colors"
            />
          </div>
        </div>
      </div> */}
      <div className="max-w-7xl mx-auto px-6  py-8 text-center text-stone-300 text-sm">
        {/* suppressHydrationWarning is added here to prevent the error.
          We use a <p> tag, ensuring it doesn't contain block elements like <div>.
        */}
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} ООО ИЛЬИН ДЕНЬ | Все права защищены.
        </p>
      </div>
    </footer>
  );
}
