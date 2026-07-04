import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function MockCard({ className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`absolute bg-white rounded-2xl shadow-2xl p-4 w-40 ${className}`}
    >
      <div className="flex gap-1.5 mb-3">
        <span className="w-2 h-2 rounded-full bg-pink" />
        <span className="w-2 h-2 rounded-full bg-gold" />
        <span className="w-2 h-2 rounded-full bg-lime" />
      </div>
      <div className="h-2 rounded-full bg-mist w-3/4 mb-2" />
      <div className="h-2 rounded-full bg-mist w-1/2 mb-4" />
      <div className="h-16 rounded-lg bg-brand-blue/10" />
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="hero" className="hero-gradient relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Marketing &amp; Growth
          </h1>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white underline decoration-lime decoration-4 underline-offset-8 mt-3">
            delivered for your business
          </h2>
          <p className="text-white/80 mt-6 max-w-md">
            Empower your business with the best technology &amp; professionals
            on demand. The best part is, we do everything for you.
          </p>
          <div className="flex flex-wrap items-center gap-5 mt-8">
            <a
              href="#journey"
              className="bg-lime text-ink font-semibold px-6 py-3 rounded-md flex items-center gap-2 hover:bg-lime-dark transition-colors"
            >
              Get Started 99$ Monthly <FaArrowRight />
            </a>
            <a href="#platform" className="text-white text-sm underline underline-offset-4">
              How it works! For Business
            </a>
          </div>
        </motion.div>

        <div className="relative h-72 hidden md:block">
          <MockCard className="top-0 left-6 rotate-[-6deg]" delay={0.1} />
          <MockCard className="top-16 left-40 rotate-[4deg]" delay={0.25} />
          <MockCard className="top-32 left-16 rotate-[-2deg]" delay={0.4} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
