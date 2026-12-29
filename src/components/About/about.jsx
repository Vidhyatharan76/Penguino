import { motion } from "motion/react";

const features = [
  {
    id: "pressing-temp",
    value: "2°C",
    label: "Pressing Temp",
  },
  {
    id: "carbonation",
    value: "4.2 bar",
    label: "Carbonation",
  },
  {
    id: "added-syrups",
    value: "0%",
    label: "Added Syrups",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col gap-8 px-8 max-w-6xl mx-auto"
      id="about"
    >
      <h2 className="font-sans text-center font-extrabold text-2xl md:text-4xl mt-20 uppercase">
        Cold-pressed. <span className="text-accent">Never cooked.</span>
      </h2>

      <p className="font-text text-center max-w-4xl mx-auto">
        Most sodas drown fruit in refined sugar and heat-pasteurization. We went
        the opposite direction, keeping everything cold, sharp, and
        unapologetically crisp.
      </p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col gap-8 md:gap-3 justify-around border-t border-t-muted-border pt-8 px-8 md:flex-row items-center"
      >
        {features.map((feat) => (
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 350, damping: 24 }}
            className="flex flex-col gap-2 text-center"
            key={feat.id}
          >
            <span className="font-extrabold text-3xl font-dot tracking-wider">
              {feat.value}
            </span>
            <p className="text-muted uppercase text-sm tracking-wide">
              {feat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] -rotate-5 mt-15 bg-surface-container-low py-3 border-y border-muted-border">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
          className="w-full flex gap-5"
        >
          {features.map((feat) => (
            <div className="flex gap-10 items-center shrink-0" key={feat.id}>
              <p className="text-muted uppercase text-3xl tracking-wide font-dot">
                {feat.label}
              </p>
              <span className="font-extrabold text-3xl font-dot tracking-wider">
                {feat.value}
              </span>
              <span className="bg-accent p-1 rounded-full"></span>
            </div>
          ))}
          {features.map((feat) => (
            <div className="flex items-center gap-10 shrink-0" key={feat.id}>
              <p className="text-muted uppercase text-3xl tracking-wide font-dot">
                {feat.label}
              </p>
              <span className="font-extrabold text-3xl font-dot tracking-wider">
                {feat.value}
              </span>
              <span className="bg-accent p-1 rounded-full"></span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}