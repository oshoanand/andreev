import { Sun, Droplets, ShieldCheck } from "lucide-react";

// export const FEATURES = [
//   {
//     id: 1,
//     title: "Pure Ingredients",
//     desc: "No artificial preservatives or additives. Just simple, honest food.",
//     icon: <ShieldCheck size={28} className="text-emerald-600" />,
//   },
//   {
//     id: 2,
//     title: "Small Batch",
//     desc: "Slow-cooked in small kettles to preserve the integrity of flavor.",
//     icon: <Droplets size={28} className="text-blue-500" />,
//   },
//   {
//     id: 3,
//     title: "Farm to Jar",
//     desc: "Ingredients sourced within 50 miles of our kitchen.",
//     icon: <Sun size={28} className="text-orange-500" />,
//   },
// ];

// --- Data ---
export const FEATURES = [
  {
    id: 1,
    title: "Натуральные Ингредиенты",
    desc: "Никаких искусственных добавок и консервантов. Только простая и честная еда.",
    icon: <ShieldCheck size={28} className="text-emerald-600" />,
    borderClass: "border border-emerald-200 hover:border-emerald-400",
  },
  {
    id: 2,
    title: "Малое Производство",
    desc: "Медленное приготовление небольшими партиями для сохранения целостности вкуса.",
    icon: <Droplets size={28} className="text-blue-500" />,
    borderClass: "border border-blue-200 hover:border-blue-400",
  },
  {
    id: 3,
    title: "С Грядки в Банку",
    desc: "Мы используем ингредиенты, собранные на местных фермах рядом с нами.",
    icon: <Sun size={28} className="text-orange-500" />,
    borderClass: "border border-orange-200 hover:border-orange-400",
  },
];
