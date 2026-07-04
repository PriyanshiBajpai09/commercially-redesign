import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaChevronUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-white">
      <div className="relative h-16 sm:h-20 overflow-hidden bg-[#c9cbe0]">
        <div
          className="absolute inset-0 bg-[#0a0a1f]"
          style={{
            clipPath:
              "polygon(0% 100%, 0% 55%, 50% 100%, 100% 55%, 100% 100%)",
          }}
        />
      </div>

      <div className="relative bg-[#0a1550] overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 right-0 h-full w-40 sm:w-56 bg-lime-400"
          style={{
            clipPath: "polygon(45% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 pt-12 pb-10 text-center">
          <div className="flex justify-center gap-4">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-11 h-11 rounded-full bg-black flex items-center justify-center text-sky-400 hover:text-lime-400 transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <p className="mt-8 text-white font-bold text-lg tracking-wide">
            <a href="#" className="hover:text-lime-400 transition-colors">
              Privacy
            </a>
            <span className="mx-2 font-normal">|</span>
            <a href="#" className="hover:text-lime-400 transition-colors">
              Terms
            </a>
          </p>

          <p className="mt-6 text-white/90 text-sm sm:text-base font-medium">
            © 2014–25 GoCommercially® | Business Growth Platform | Vibence Inc.
          </p>

          <div className="w-10 border-t border-white/40 mx-auto mt-8" />

          <p className="mt-6 text-white/90 text-sm sm:text-base">
            Made with <span className="text-red-500">❤️</span> Globally
          </p>
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-gray-500/90 hover:bg-gray-600 text-white flex items-center justify-center shadow-lg transition-colors"
        aria-label="Scroll to top"
      >
        <FaChevronUp size={16} />
      </button>
    </footer>
  );
}

export default Footer;