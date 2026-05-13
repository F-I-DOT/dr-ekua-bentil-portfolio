export default function ThemeToggle({ dark, toggle }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`relative w-14 h-7 rounded-full transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-rose-deep focus:ring-offset-2 ${
        dark
          ? "bg-gradient-to-r from-rose-deeper to-rose-deep"
          : "bg-gradient-to-r from-rose-mid to-rose-warm"
      }`}
    >
      {/* Track icons */}
      <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[11px] select-none">
        🌙
      </span>
      <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[11px] select-none">
        ☀️
      </span>

      {/* Thumb */}
      <span
        className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-500 flex items-center justify-center text-sm ${
          dark ? "left-7" : "left-0.5"
        }`}
      >
        {dark ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
