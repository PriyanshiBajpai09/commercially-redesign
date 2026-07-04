import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaBullhorn } from "react-icons/fa";

function NumberPattern() {
  const nums = Array.from({ length: 35 }, (_, i) => i + 1);
  return (
    <div className="absolute inset-0 grid grid-cols-5 sm:grid-cols-7 gap-x-6 gap-y-2 p-6 pointer-events-none select-none opacity-[0.06] text-white font-display font-extrabold text-3xl md:text-5xl overflow-hidden">
      {nums.map((n) => (
        <span key={n}>{n}</span>
      ))}
    </div>
  );
}

function Platform() {
  return (
    <section id="platform" className="relative">
      <div className="relative bg-charcoal text-white overflow-hidden">
        <NumberPattern />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 md:pt-28 pb-28 md:pb-36 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-tight">
              PLATFORM.
              <br />
              PROCESS.
              <br />
              PROFESSIONALS.
            </h2>

            <p className="text-white/70 mt-5 max-w-sm text-sm md:text-base">
              What if you can{" "}
              <span className="font-semibold text-white underline decoration-lime decoration-2 underline-offset-2">double</span>{" "}
              your{" "}
              <span className="font-semibold text-white underline decoration-lime decoration-2 underline-offset-2">business growth rate</span>{" "}
              in{" "}
              <span className="font-semibold text-white underline decoration-lime decoration-2 underline-offset-2">90 days</span>?
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a href="#solution" className="bg-lime text-ink font-semibold text-sm px-6 py-3 rounded-md hover:bg-lime-dark transition-colors">
                GET IN TOUCH
              </a>
              <div className="flex items-center gap-2">
                {[FaFacebookF, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-lime hover:text-ink transition-colors text-xs">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="hidden md:flex justify-center">
            <div className="relative w-56 h-56 rounded-[2rem] bg-gradient-to-br from-brand-blue to-brand-blue-dark flex items-center justify-center shadow-2xl">
              <FaBullhorn className="text-7xl text-white" />
              <span className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gold flex items-center justify-center text-ink font-bold text-sm">90</span>
              <span className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full bg-pink flex items-center justify-center text-white text-lg font-bold">%</span>
            </div>
          </motion.div>
        </div>

        <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 100" preserveAspectRatio="none" style={{ height: "70px" }}>
          <path fill="currentColor" d="M0,0 C480,100 960,0 1440,60 L1440,100 L0,100 Z" />
        </svg>
      </div>

      <div className="bg-white pt-4 pb-24 px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] border border-black/5 p-8 md:p-12 text-center -mt-20 md:-mt-28">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink">WHO WE ARE?</h2>

          <p className="text-ink/70 mt-6 text-sm md:text-base leading-relaxed">
            The right <strong>marketing tools</strong>, technology and{" "}
            <strong>advice</strong> can be the difference when working on the{" "}
            <strong>growth</strong> of a <strong>small business</strong>. New
            platform <strong>GoCommercially</strong> is{" "}
            <strong>delivering</strong> all this and much more at{" "}
            <strong>attractive price</strong> points.
          </p>

          <p className="text-ink/70 mt-4 text-sm md:text-base leading-relaxed">
            The <strong>small business world</strong> is more{" "}
            <strong>competitive</strong> than ever, which means without the{" "}
            <strong>right approach</strong> to marketing and access to{" "}
            <strong>smart marketing tools</strong> and{" "}
            <strong>technology</strong>, a business is working handcuffed.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Platform;