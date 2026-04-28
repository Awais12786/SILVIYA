import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "Digital Systems",
  "Brand Strategy",
  "Email Marketing",
  "Web Content",
  "Hands-on Execution",
  "Digital Systems",
  "Brand Strategy",
  "Email Marketing",
  "Web Content",
  "Hands-on Execution",
];

export default function StuckSection() {
  return (
    <section
      id="strategy"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-primary overflow-hidden text-surface"
    >
      <div className="overflow-hidden mb-10 md:mb-16 py-2">
        {/* Duration ko 150 kar diya hai ultra-smooth aur slow speed k liye */}
        <motion.div
          className="flex whitespace-nowrap font-oswald italic text-2xl md:text-4xl uppercase tracking-tighter text-secondary-container items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-6 md:px-10">{item}</span>
              <span className="text-xl md:text-2xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <ScrollReveal>
            <h3 className="text-4xl md:text-6xl font-oswald leading-[1.1] mb-8 uppercase">
              MORE THAN STRATEGY. FULL-PICTURE EXECUTION.
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <ul className="space-y-6 mb-12">
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  I work across the full picture—social, websites, email, and systems, ensuring everything connects.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Most businesses struggle with structure and actually getting things done. That’s where I step in.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  I also volunteer to build communities, because a human-centric approach is at the core of my work.
                </p>
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a
              href="#experience"
              className="inline-block bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform uppercase"
            >
              View Experience
            </a>
          </ScrollReveal>
        </div>
        <ScrollReveal direction="right" distance={40}>
          <div className="relative flex justify-center mt-10 md:mt-0">
            <img
              alt="Silviya Belahcen - Digital Marketing"
              className="w-full max-w-md aspect-square object-cover rounded-xl shadow-2xl"
              src="https://img.freepik.com/premium-photo/portrait-smiling-beautiful-business-asian-woman-with-suit-working-office-desk-using-computer_1645-273.jpg"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
