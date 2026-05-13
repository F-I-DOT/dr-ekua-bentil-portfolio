import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ dark, toggle, onEdit, editMode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Achievements", "Testimonials", "Interests"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm border-b border-rose-mid/30 dark:border-rose-deeper/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <span className="font-display text-lg font-light tracking-wide text-rose-deep dark:text-rose-warm truncate">
          Dr. Evelyn Ekua Bentil
        </span>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs tracking-widest uppercase text-rose-dark dark:text-rose-mid hover:text-rose-deep dark:hover:text-rose-warm transition-colors duration-200 font-body"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Edit toggle */}
          <button
            onClick={onEdit}
            className={`text-xs tracking-widest uppercase px-4 py-1.5 rounded-full border font-body transition-all duration-200 ${
              editMode
                ? "bg-rose-deep text-white border-rose-deep"
                : "border-rose-mid dark:border-rose-deeper text-rose-deep dark:text-rose-warm hover:bg-rose-light dark:hover:bg-rose-deeper/30"
            }`}
          >
            {editMode ? "✓ Done" : "✏️ Edit"}
          </button>

          <ThemeToggle dark={dark} toggle={toggle} />
        </div>
      </div>
    </nav>
  );
}
