import { motion } from "framer-motion";
import {
  FaExchangeAlt,
  FaDesktop,
  FaShareAlt,
  FaSearch,
  FaStar,
  FaUserPlus,
} from "react-icons/fa";

const leftStats = [
  { label: "Website & Ad Campaign Conversions by", value: "20%", brand: "GO Convert", color: "#8b5cf6", icon: FaExchangeAlt },
  { label: "Social Engagement by", value: "50%", brand: "GO Social", color: "#22c55e", icon: FaShareAlt },
  { label: "Business Reviews & Engagement by", value: "25%", brand: "GO Reviews", color: "#ec4899", icon: FaStar },
];

const rightStats = [
  { label: "Website Speed by", value: "50%", brand: "GO Websites", color: "#ef4444", icon: FaDesktop },
  { label: "Google Ranks & Traffic by", value: "25%", brand: "GO SEO", color: "#f59e0b", icon: FaSearch },
  { label: "Number of Leads by", value: "15%", brand: "GO Leads", color: "#60a5fa", icon: FaUserPlus },
];

function TriangleMarker() {
  return (
    <div className="flex justify-center py-4">
      <div className="w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[13px] border-t-[#e2542d]" />
    </div>
  );
}

function StatCard({ item, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "left" ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative bg-white rounded-xl overflow-hidden shadow-lg flex items-stretch w-full max-w-xs"
    >
      <div className="p-4 flex-1 flex items-center">
        <p className="text-ink text-xs md:text-sm font-medium leading-snug">{item.label}</p>
      </div>
      <div
        className="px-4 py-3 text-white font-display font-extrabold text-xl md:text-2xl flex flex-col items-center justify-center shrink-0"
        style={{ backgroundColor: item.color }}
      >
        {item.value}
        <span className="text-[9px] font-semibold text-white/90 mt-1 whitespace-nowrap">
          {item.brand}
        </span>
      </div>
      <span
        className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-white shadow"
        style={{ backgroundColor: item.color }}
      >
        <item.icon size={13} />
      </span>
    </motion.div>
  );
}

function GrowthHub() {
  return (
    <section className="bg-brand-blue px-6 pb-24">
      <div className="max-w-3xl mx-auto text-center">
        <TriangleMarker />
        <h2 className="font-display text-xl md:text-3xl font-extrabold text-white">
          Choose "GoCommercially Marketing Solutions" for business.
        </h2>
        <p className="text-white/80 text-sm md:text-base mt-4">
          All that's required to grow and scale big, online & offline. You as
          a business will have access to the best software & apps to market
          and ensure ROI in your business, as a single subscription. You can
          also choose on-demand marketing professionals who manage all for
          your business needs.
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-[1fr_auto_1fr] gap-y-8 md:gap-x-8 items-center">
        <div className="flex flex-col gap-8 items-center md:items-end">
          {leftStats.map((item) => (
            <StatCard key={item.brand} item={item} align="left" />
          ))}
        </div>

        <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-2 border-dashed border-white/30 flex items-center justify-center mx-auto shrink-0">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white flex items-center justify-center">
            <span className="font-display font-black text-2xl text-ink tracking-tight">GO</span>
          </div>
        </div>

        <div className="flex flex-col gap-8 items-center md:items-start">
          {rightStats.map((item) => (
            <StatCard key={item.brand} item={item} align="right" />
          ))}
        </div>
      </div>

      <div className="text-center mt-20 max-w-3xl mx-auto">
        <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white">
          How <span className="font-black">GoCommercially</span> can help your{" "}
          <span className="font-black">business</span>?
        </h2>
        <p className="text-white font-semibold mt-4 text-sm md:text-base">
          After talking to 100+ subscribers we are very sure that the best
          way to move forward here is a demo
        </p>
        <p className="text-white/70 mt-2 text-sm md:text-base">
          And where we can help you set your respective GO Platforms of
          choice, along with freebies. Trust me this 1 hour of the demo would
          be very helpful for you to understand how you can embark upon a
          sustainable & fast growth model for your business.
        </p>
      </div>
    </section>
  );
}

export default GrowthHub;