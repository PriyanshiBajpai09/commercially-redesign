import { motion } from "framer-motion";

function Journey() {
  return (
    <section id="journey" className="relative">
      <div className="bg-brand-blue h-10 md:h-16" style={{ clipPath: "polygon(0 0, 100% 0, 100% 30%, 0 100%)" }} />

      <div className="bg-charcoal pb-20 px-6 text-center -mt-1">
        <div className="max-w-2xl mx-auto pt-4">
          <motion.svg
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            viewBox="0 0 120 140"
            className="w-28 h-32 mx-auto"
          >
            <circle cx="60" cy="55" r="50" fill="#2f6fed" stroke="#dfe7fb" strokeWidth="3" strokeDasharray="4 3" />
            <circle cx="60" cy="55" r="38" fill="#1c3ce0" />
            <text x="60" y="52" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800" fontFamily="Poppins, sans-serif">100%</text>
            <text x="60" y="68" textAnchor="middle" fill="#dfe7fb" fontSize="6" fontWeight="600">SATISFACTION</text>
            <text x="60" y="76" textAnchor="middle" fill="#dfe7fb" fontSize="6" fontWeight="600">GUARANTEED</text>
            <path d="M25 90 L60 105 L95 90 L95 130 L60 118 L25 130 Z" fill="#2f6fed" />
          </motion.svg>

          <p className="font-mono text-xs tracking-[0.3em] text-lime mt-4">
            BUSINESS MARKETING PLATFORM
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-4">
            Start Your Business
            <br />
            Growth Journey Today
          </h2>
        </div>

        <div className="max-w-3xl mx-auto mt-12 bg-charcoal border border-white/10 rounded-2xl grid sm:grid-cols-2 overflow-hidden text-left">
          <div className="bg-gold p-6 flex items-center">
            <p className="font-display text-lg md:text-xl font-extrabold text-ink">
              Why this year will get you nonstop business growth?
            </p>
          </div>
          <div className="p-4 flex items-center justify-center bg-white/5">
            <img
              src="https://images.unsplash.com/vector-1758132127919-ddef1a5b1b14?auto=format&fit=crop&w=400&q=80"
              alt="Rocket ship illustration"
              className="max-h-40 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;