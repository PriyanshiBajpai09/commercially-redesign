import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaClock,
  FaThLarge,
  FaMoneyBillWave,
  FaMagic,
  FaTrophy,
  FaKey,
  FaAward,
  FaGift,
  FaCheck,
  FaBookmark,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";

const features = [
  { icon: FaBriefcase, title: "All You Need", desc: "All your business growth & marketing needs to be served through a single platform. We bet you find any other platform to be so closely knit for your business needs.." },
  { icon: FaClock, title: "Saves Time", desc: "Fully managed and done for you, it saves time, allows you to focus more on your business goals and running your business profitably." },
  { icon: FaThLarge, title: "Platform + Professionals", desc: "Get all the platforms needed, along with experts, as one without the other is of no good use and results in wasted resources. Choose GO Professionals for complete peace of mind, run your marketing on autopilot." },
  { icon: FaMoneyBillWave, title: "Saves You Money", desc: "GoCommercially not only saves your precious time, but also get you ROI & thus saves you money! Do you think, inhouse marketing team & platform's still needed, includes all for one single subscription." },
  { icon: FaMagic, title: "It's not difficult", desc: "We understand it's not easy to run any business, hence you need GoCommercially. We bring in the expertise and support needed to ensure everything gets done with quality." },
  { icon: FaTrophy, title: "Improves with time", desc: "GoCommercially is an experiential learning-based platform, which ensures that your brand presence, leads/sales & results with trackable ROI improves over time." },
];

const stats = [
  { icon: FaKey, title: "Founded by Experts", color: "text-gold", desc: "We are a team of experts with a track record spanning 15+ years & a cumulative experience of 300+ man-years. You are in the company of people who've been there & done that." },
  { icon: FaAward, title: "Award Winning Technology", color: "text-lime", desc: "As a leader in the small business marketing vertical, we are proud to claim that our proposition is unmatched for the capability of our technology and applications." },
  { icon: FaGift, title: "Affordable & easy to implement", color: "text-[#4fb2e8]", desc: "On a shoestring budget or a startup, no worries. We can define solutions for almost any size & scale and will get you results making the best use of the budget you have." },
  { icon: FaCheck, title: "Over 1000+ Businesses already using it.", color: "text-[#ff5a3c]", desc: "Implemented successfully for 1000+ of businesses. Helping them grow, and getting them amazing business results across online & offline." },
  { icon: FaBookmark, title: "Always Researching & Innovating", color: "text-[#4fb2e8]", desc: "Marketing is ever-changing and always new challenges are emerging, so we're constantly researching and developing new products, marketing channels etc to help you grow." },
  { icon: FaStar, title: "Helping Small Businesses Grow", color: "text-pink", desc: "We strive to help small businesses grow. All our processes, technology, experts aim for the same goals. Visit our \"Business Growth Community\"" },
];

function RainbowDivider() {
  return (
    <div
      className="h-[3px] w-full"
      style={{ background: "linear-gradient(90deg, #ff4f4f, #ff9f40, #ffe14f, #7ed321, #40c9c9, #4f8cff, #a94fff)" }}
    />
  );
}

function TriangleMarker({ color = "#e2542d" }) {
  return (
    <div className="flex justify-center py-4">
      <div
        className="w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[13px]"
        style={{ borderTopColor: color }}
      />
    </div>
  );
}

function ProblemCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl bg-[#3ec9e6] p-6 md:p-8 max-w-sm mx-auto"
    >
      <h3 className="font-display text-3xl font-extrabold text-ink">Problem</h3>
      <p className="text-ink/80 mt-3 text-sm md:text-base">
        Business struggle for want of right marketing technology & they need to depend on expensive agency retainers.
      </p>

      <div className="relative mt-6 bg-[#0d1220] rounded-xl p-6 pl-8">
        <span className="absolute left-2 top-6 bottom-6 flex items-center">
          <span className="[writing-mode:vertical-rl] text-[10px] tracking-widest text-white/40 font-mono">
            PITCH DECK V 1.0
          </span>
        </span>

        <div className="space-y-4">
          <div>
            <h4 className="text-[#4fc3f7] font-display font-bold text-sm">Problem 1</h4>
            <p className="text-white/80 text-xs mt-1">
              Do you think SMB's have access to right tools & technology at fair price & efficacy.
            </p>
          </div>
          <div>
            <h4 className="text-[#4fc3f7] font-display font-bold text-sm">Problem 2</h4>
            <p className="text-white/80 text-xs mt-1">
              Do you think businesses can blindly trust professionals available with any agency for marketing dollars.
            </p>
          </div>
          <div>
            <h4 className="text-[#4fc3f7] font-display font-bold text-sm">Problem 3</h4>
            <p className="text-white/80 text-xs mt-1">
              Is there a way to get best minds work for you at a fraction of cost without perils of freelancing.
            </p>
          </div>
        </div>

        <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-gold flex items-center justify-center text-ink">
          <FaArrowRight size={13} />
        </span>
      </div>
    </motion.div>
  );
}

function WhyUs() {
  return (
    <section id="whyus">
      <RainbowDivider />
      <TriangleMarker />

      <div className="bg-brand-blue text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-12 text-center">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              >
                <f.icon className="text-3xl mx-auto mb-3" />
                <h3 className="font-display font-bold text-lg">{f.title}</h3>
                <p className="text-white/70 text-sm mt-2 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24">
            <ProblemCard />
          </div>
        </div>
      </div>

      <div className="bg-ink text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            >
              <s.icon className={`text-2xl mx-auto mb-3 ${s.color}`} />
              <h3 className={`font-display font-bold text-base md:text-lg ${s.color}`}>{s.title}</h3>
              <p className="text-white/70 text-sm mt-2 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-white text-ink rounded-3xl p-10 md:p-14 mt-20 text-center"
        >
          <span className="text-ink/60 text-lg">Why GoCommercially?</span>
          <div className="w-10 h-[3px] bg-ink/30 mx-auto my-4" />
          <h2 className="font-display text-2xl md:text-4xl font-extrabold leading-snug">
            Everything is done for your business,{" "}
            <span className="bg-lime px-2 py-0.5 rounded">fully managed</span>.
          </h2>
          <p className="text-ink/70 mt-6 max-w-xl mx-auto text-sm md:text-base">
            Get access to marketing technology & platforms you need for your
            business. Also, GO Professionals who are marketing, design &
            technology experts you can choose for diverse ongoing & short
            term needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyUs;