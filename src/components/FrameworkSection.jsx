import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
];

export default function FrameworkSection() {
  return (
    // Yahan pt-8 md:pt-12 kar diya gaya hai top padding kam karne k liye
    <section
      id="experience"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface"
    >
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-primary items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-xl md:text-3xl opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 relative">
          {/* Card 1 - B EYE Current */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="B EYE"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://www.webanchor.net/assets/images/seo-banner1.png"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    01
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  Aug 2023 — Present
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  NCG
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Digital Marketing Manager
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Managing comprehensive digital strategies, overseeing content creation, and running targeted campaigns to drive brand engagement and growth.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 - B EYE Previous */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="B EYE Content"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://img.freepik.com/premium-photo/business-woman-with-tablet-smile-research-ideas-inspiration-project-digital-marketing-agency-creative-female-designer-professional-mindset-web-design-with-tech-mockup-space_590464-173993.jpg?semt=ais_hybrid&w=740&q=80"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    02
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  Jul 2020 — Present
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  INDEPENDENT
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Brand & Digital Consultant
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Partnering with businesses to establish structured digital operations, develop CRM systems, and execute clear marketing strategies.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 - Upwork */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Upwork Freelance"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://img.freepik.com/free-photo/portrait-female-business-executive-holding-digital-tablet_1170-1123.jpg?semt=ais_hybrid&w=740&q=80"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    03
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  Sep 2021 — Mar 2023
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  STUDIOMADE
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Growth Manager
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Spearheaded growth initiatives, executing modular services and driving digital performance for dynamic client accounts.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4 - Silk'n */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Silk'n"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://www.shutterstock.com/image-photo/creative-professional-office-portrait-smiling-600nw-2663999679.jpg"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    04
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  Aug 2020 — Sep 2021
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  MANAGED LANGUAGE
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Marketing Manager
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Coordinated marketing operations, managed digital assets, and optimized workflows to support global language service delivery.
                </p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
