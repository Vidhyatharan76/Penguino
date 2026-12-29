import { motion } from "motion/react";
import { Citrus, Flame, Sparkles } from "lucide-react";

const flavors = [
  {
    id: 1,
    name: "Blood Orange & Rosemary",
    icon: Citrus,
    accent: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    note: "Crisp citrus with herbal warmth",
  },
  {
    id: 2,
    name: "Ginger & Hibiscus",
    icon: Flame,
    accent: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    note: "Tart floral bite with slow heat",
  },
  {
    id: 3,
    name: "Yuzu & Mint",
    icon: Sparkles,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    note: "Bright botanical lift and clean finish",
  },
];

export default function Flavors() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true, amount: 0.3 }}
      className="flex flex-col gap-5 max-w-6xl mx-auto md:mt-20"
      id="flavors"
    >
      <h1 className="text-2xl text-center font-sans font-extrabold md:text-4xl">
        EXPLORE OUR COLD-PRESSED{""}
        <span className="text-accent block">BOTANICAL SODAS</span>
      </h1>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-10 mx-auto">
        {flavors.map((flavor, index) => {
          const Icon = flavor.icon;
          return (
            <div
              key={flavor.name}
              style={{ top: `${96 + index * 20}px` }}
              className="sticky transition-colors bg-zinc-900/80 border border-white/10 min-h-50 w-full rounded-xl hover:border-orange-500/50 flex flex-col gap-5 py-5 items-center md:backdrop-blur-none backdrop-blur-md"
            >
              <div
                className={`p-2 rounded-xl flex items-center justify-center ${flavor.accent}`}
              >
                <Icon className="w-10 h-10" />
              </div>
              <h1 className="text-white font-sans font-extrabold text-lg text-center">
                {flavor.name}
              </h1>
              <p className="text-muted">{flavor.note}</p>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}