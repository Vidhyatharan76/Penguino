import { motion } from "motion/react";
import can from "../../assets/can.png";

export default function Home() {
  return (
      <section className="min-h-dvh mt-[8rem]" id="home">
      <div className="relative h-dvh flex flex-col gap-0 px-10 py-5 overflow-hidden">
        <div className ="flex flex-col gap-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-sans text-center text-3xl font-extrabold text-title md:text-6xl"
            >
              CRAFTED IN THE <span className="text-accent">COLD</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="text-center text-md text-muted font-text"
            >
              Small-batch botanical sodas pressed at 2°C and carbonated at 4.2 bar.
              Real winter citrus, volcanic mineral water, zero syrups.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex gap-3 justify-center"
            >
               <motion.a
                href="#flavors"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="transition cursor-pointer text-black bg-accent px-6 py-3 rounded-full text-center"
              >
                Explore flavors
              </motion.a>

              <motion.a
                href="#about"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="transition cursor-pointer bg-btn/80 px-6 py-3 rounded-full border border-muted-border text-center"
              >
                Read our story
              </motion.a>
            </motion.div>
          </div>
          <motion.img
            src={can}
            alt="Cooldrink image"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
            className="w-100 mx-auto drop-shadow-[0_0_28px_rgba(249,115,22,0.55)] pointer-events-none md:absolute md:w-115 md:top-30 md:left-1/2 md:-translate-x-1/2"
          />
        </div>
      </section>
  );
}