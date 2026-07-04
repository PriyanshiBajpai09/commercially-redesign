import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const links = [
  { label: "Home", href: "#" },
  { label: "Products", href: "#platform" },
  { label: "Solutions", href: "#solution" },
  { label: "Resources", href: "#whyus" },
  { label: "Pricing", href: "#whyus" },
  { label: "About", href: "#platform" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-charcoal transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-black/30" : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-xl font-bold text-white">
          Go<span className="text-lime">Commercially</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm text-white/80 hover:text-white transition-colors">
            Login
          </a>
          <a
            href="#hero"
            className="bg-lime text-ink font-semibold text-sm px-5 py-2 rounded-md hover:bg-lime-dark transition-colors"
          >
            Get Started
          </a>
        </div>

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-charcoal border-t border-white/10 px-6 py-4">
          <ul className="flex flex-col gap-4 text-white/80 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 mt-5">
            <a href="#" className="text-sm text-white/80">
              Login
            </a>
            <a href="#hero" className="bg-lime text-ink font-semibold text-sm px-5 py-2 rounded-md">
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
