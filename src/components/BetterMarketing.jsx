import { motion } from "framer-motion";
import { FaPlay, FaCheckSquare } from "react-icons/fa";

function Confetti() {
  const shapes = [
    { cls: "bg-[#ffd93d]", style: { top: "10%", left: "8%", width: 26, height: 26, borderRadius: "50%" } },
    { cls: "bg-[#ff6b6b]", style: { top: "60%", left: "5%", width: 20, height: 20, transform: "rotate(20deg)" } },
    { cls: "bg-white/80", style: { top: "20%", left: "20%", width: 24, height: 24, transform: "rotate(45deg)" } },
    { cls: "bg-[#4f8cff]", style: { top: "70%", left: "22%", width: 22, height: 22, borderRadius: "50%" } },
    { cls: "bg-white/60", style: { top: "15%", right: "18%", width: 22, height: 22, transform: "rotate(15deg)" } },
    { cls: "bg-[#ffd93d]", style: { top: "65%", right: "10%", width: 18, height: 18, borderRadius: "50%" } },
    { cls: "bg-[#ff6b6b]", style: { top: "40%", right: "6%", width: 24, height: 24 } },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((s, i) => (
        <span key={i} className={"absolute " + s.cls} style={s.style} />
      ))}
    </div>
  );
}

function BetterMarketing() {
  return (
    <section className="bg-brand-blue px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-brand-blue-dark to-brand-blue min-h-[320px] md:min-h-[420px]">
          <Confetti />

          <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center text-center px-6">
            <button
              type="button"
              aria-label="Play video"
              className="w-16 h-16 rounded-full bg-white/15 border-2 border-white flex items-center justify-center mb-5 hover:bg-white/25 transition-colors">
              <FaPlay className="text-white text-lg ml-1" />
            </button>
            <h3 className="font-display text-3xl md:text-4xl font-extrabold text-white">
              Better Marketing
            </h3>
            <a
              href="#hero"
              className="mt-6 inline-flex items-center gap-3 bg-ink/80 border border-white/30 text-white font-semibold px-5 py-3 rounded-md hover:bg-ink transition-colors text-sm">
              <FaCheckSquare />
              <span className="text-left leading-tight">
                Get Started
                <br />
                <span className="text-xs font-normal text-white/70">99$ Monthly</span>
              </span>
            </a>
          </div>
        </motion.div>

        <div className="text-center mt-16">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">
            <span className="font-black">NONSTOP</span> BUSINESS GROWTH
          </h2>
          <div className="w-24 h-[2px] bg-white/30 mx-auto mt-6" />
        </div>
      </div>
    </section>
  );
}

export default BetterMarketing;