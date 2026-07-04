import { motion } from "framer-motion";
import {
  FaLayerGroup,
  FaUsers,
  FaCogs,
  FaClipboardCheck,
  FaChartLine,
} from "react-icons/fa";

const items = [
  {
    icon: FaLayerGroup,
    title: "Platform",
    desc: "All the tools, softwares, platforms your business need.",
  },
  {
    icon: FaUsers,
    title: "Professionals",
    desc: "Marketing, design & technology experts on demand.",
  },
  {
    icon: FaCogs,
    title: "Process",
    desc: "All the processes vetted by global experts, for maximum ROI.",
  },
  {
    icon: FaClipboardCheck,
    title: "Audit",
    desc: "Each & every delivery or task audited for benchmarks & quality.",
  },
  {
    icon: FaChartLine,
    title: "Growth",
    desc: "Sustained & ever increasing business growth.",
  },
];

function TabletMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative w-64 md:w-80 mx-auto"
    >
      <div className="rounded-[2rem] bg-white shadow-2xl border-[10px] border-[#0b0d12] p-4">
        <div className="bg-brand-blue rounded-lg px-3 py-2 flex items-center justify-between mb-3">
          <span className="text-white text-xs font-semibold font-display">
            Dashboard
          </span>
          <span className="w-2 h-2 rounded-full bg-lime" />
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-mist rounded-md p-2">
            <div className="h-2 w-10 bg-ink/10 rounded-full mb-1.5" />
            <div className="h-4 w-14 bg-ink/20 rounded-full" />
          </div>
          <div className="bg-mist rounded-md p-2">
            <div className="h-2 w-10 bg-ink/10 rounded-full mb-1.5" />
            <div className="h-4 w-14 bg-ink/20 rounded-full" />
          </div>
        </div>

        <div className="bg-mist rounded-md p-3 flex items-end gap-1.5 h-20">
          {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-lime rounded-sm"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 mt-3">
          <div
            className="w-12 h-12 rounded-full shrink-0"
            style={{
              background:
                "conic-gradient(#7ed321 0 40%, #1c3ce0 40% 70%, #f0b429 70% 100%)",
            }}
          />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 bg-ink/10 rounded-full w-full" />
            <div className="h-2 bg-ink/10 rounded-full w-2/3" />
          </div>
        </div>
      </div>

      {/* Hand/base shadow to suggest it's being held */}
      <div className="mx-auto mt-2 w-40 h-4 bg-black/40 blur-xl rounded-full" />
    </motion.div>
  );
}

function Solution() {
  return (
    <section id="solution" className="bg-ink text-white py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex justify-center mb-5">
          <div className="w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[13px] border-t-[#e2542d]" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold">
          One-Stop Solution To Help You Grow Your Business Fast.
        </h2>
        <p className="text-lime font-semibold text-sm md:text-base mt-4">
          Trusted by Tier 1 Enterprises, serving Small &amp; Medium Scale
          Businesses Globally.
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="flex flex-col gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-4"
            >
              <item.icon className="text-2xl text-lime mt-1 shrink-0" />
              <div>
                <h3 className="font-display text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <TabletMockup />
      </div>
    </section>
  );
}

export default Solution;