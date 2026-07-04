import { FaWordpress, FaSearchDollar, FaAddressBook, FaHashtag, FaMailBulk, FaFileAlt } from "react-icons/fa";

const rows = [
  { tool: "WordPress", icon: FaWordpress, feature: "Website Builder" },
  { tool: "Moz", icon: FaSearchDollar, feature: "SEO Platform" },
  { tool: "Zoho CRM", icon: FaAddressBook, feature: "Lead Management" },
  { tool: "Hootsuite", icon: FaHashtag, feature: "Social Media" },
  { tool: "Mailchimp", icon: FaMailBulk, feature: "Email Marketing" },
  { tool: "Unbounce", icon: FaFileAlt, feature: "Landing Page Builder" },
];

function Marketing() {
  return (
    <section className="bg-brand-blue pt-20 pb-16 px-6">
      <div className="max-w-4xl mx-auto border border-white/30 rounded-xl p-6 md:p-10">
        <div className="text-center mb-6">
          <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white">
            DIGITAL MARKETING PLATFORM
          </h2>
          <p className="text-white font-semibold text-sm md:text-base mt-2">
            GoCommercially is the most advanced &amp; feature-rich platform for
            business growth.
          </p>
        </div>

        <div className="bg-mist rounded-lg grid md:grid-cols-2 relative overflow-hidden border-l border-black/10">
          <div className="p-6 md:p-8 flex flex-col gap-3">
            {rows.map((row) => (
              <div key={row.tool} className="flex items-center gap-2">
                <span className="flex items-center gap-2 bg-white text-ink text-sm font-semibold rounded-md px-3 py-2 w-40 shrink-0">
                  <row.icon className="text-brand-blue shrink-0" />
                  {row.tool}
                </span>
                <span className="flex-1 bg-purple text-white text-xs md:text-sm font-medium text-center rounded-full py-2 px-2">
                  {row.feature}
                </span>
              </div>
            ))}
          </div>

          <div className="relative flex items-center justify-center min-h-[280px] md:min-h-0 bg-[#e9ebee]">
            <img
              src="https://images.unsplash.com/photo-1758518727888-ffa196002e59?auto=format&fit=crop&w=600&q=80"
              alt="Smiling business professional"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
            />
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-white shadow-lg flex flex-col items-center justify-center">
              <span className="font-display text-2xl md:text-3xl font-extrabold text-ink">GO</span>
              <span className="text-[9px] font-mono tracking-widest text-ink/50">
                COMMERCIALLY
              </span>
            </div>
          </div>

          <span className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-purple text-white items-center justify-center font-display font-bold text-xs border-4 border-mist">
            VS
          </span>
        </div>
      </div>

      <p className="text-center mt-10">
        <a href="#journey" className="text-white font-semibold underline underline-offset-4">
          Enjoy the endless possibilities
        </a>
      </p>
    </section>
  );
}

export default Marketing;