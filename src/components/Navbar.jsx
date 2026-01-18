import { useState, useEffect } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${
          scrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <a
          href="#home"
          className="text-xl font-semibold tracking-wide text-white"
        >
          Akshay<span className="text-indigo-400"> kate</span>
        </a>

        {/* DESKTOP LINKS */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-300">
          {links.map((link) => (
            <li key={link.name} className="relative group">
              <a
                href={link.href}
                className="hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>

              {/* Premium underline */}
              <span
                className="absolute left-0 -bottom-1 h-[2px] w-0 
                bg-gradient-to-r from-indigo-400 to-purple-500 
                group-hover:w-full transition-all duration-300"
              />
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full text-sm font-medium text-white
            bg-gradient-to-r from-indigo-500 to-purple-600
            hover:opacity-90 transition shadow-lg"
          >
            Get in Touch
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-white"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black/80 backdrop-blur-xl border-t border-white/10">
          <ul className="flex flex-col items-center gap-6 py-8 text-gray-300">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-lg hover:text-white transition"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 px-8 py-3 rounded-full text-white text-sm font-medium
              bg-gradient-to-r from-indigo-500 to-purple-600"
            >
              Get in Touch
            </a>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
