import { EditableText, EditableLabel } from "./EditableField";
import heroPic from "../assets/hero.png";

export default function Hero({ profile, update, editMode }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-gradient-to-br from-rose-blush via-rose-light to-rose-mid/40 dark:from-gray-950 dark:via-gray-900 dark:to-rose-deeper/30">
      {/* Blobs */}
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-rose-warm/20 dark:bg-rose-deeper/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-rose-mid/20 dark:bg-rose-deeper/10 blur-3xl pointer-events-none" />

      {/* Floating dots */}
      {[
        "top-32 left-10", "top-52 left-24", "bottom-40 right-16", "bottom-64 right-36", "top-40 right-48"
      ].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full bg-rose-warm/40 dark:bg-rose-deep/40`} />
      ))}

      <div className="max-w-6xl mx-auto px-6 w-full py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text side */}
          <div className="animate-fade-up space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-rose-dark dark:bg-rose-warm" />
              <span className="text-xs tracking-[0.18em] uppercase text-rose-dark dark:text-rose-warm font-medium font-body">
                {profile.university}
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-rose-deep dark:text-rose-warm">
              {profile.name.split(" ").slice(0, 2).join(" ")}
              <br />
              <em className="italic font-normal">{profile.name.split(" ").slice(2).join(" ")}</em>
            </h1>

            <div>
              <EditableLabel editMode={editMode}>Your Title / Role</EditableLabel>
              <EditableText
                value={profile.title}
                onChange={(v) => update("title", v)}
                editMode={editMode}
                placeholder="Your title or role..."
                className="text-rose-dark dark:text-rose-mid text-base font-body font-light leading-relaxed"
              />
            </div>

            <div>
              <EditableLabel editMode={editMode}>Short Bio (2–3 sentences)</EditableLabel>
              <EditableText
                value={profile.bio}
                onChange={(v) => update("bio", v)}
                editMode={editMode}
                placeholder="Write a short introduction about yourself — your passion, your work, and what drives you..."
                multiline
                rows={4}
                className="text-rose-dark/80 dark:text-rose-mid/80 text-base font-body font-light leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#about" className="px-8 py-3 rounded-full bg-rose-deep dark:bg-rose-deeper text-white text-xs tracking-widest uppercase font-medium font-body hover:bg-rose-deeper transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-rose-deep/20">
                My Journey
              </a>
              <a href="#achievements" className="px-8 py-3 rounded-full border border-rose-mid dark:border-rose-deeper text-rose-deep dark:text-rose-warm text-xs tracking-widest uppercase font-medium font-body hover:bg-rose-light dark:hover:bg-rose-deeper/30 transition-all duration-200 hover:-translate-y-0.5">
                Achievements
              </a>
            </div>
          </div>

          {/* Photo side */}
          <div className="flex justify-center animate-fade-up">
            <div className="relative">
              <div className="absolute inset-0 rounded-[180px_180px_160px_160px] bg-rose-warm/20 dark:bg-rose-deeper/30 blur-2xl scale-110" />
              <div className="relative w-72 h-[420px] md:w-[310px] md:h-[440px] rounded-[180px_180px_160px_160px] overflow-hidden shadow-2xl shadow-rose-deep/25 dark:shadow-rose-deeper/40 border-4 border-white/50 dark:border-rose-deeper/50">
                <img
                  src={heroPic}
                  alt="Dr. Evelyn Ekua Bentil"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback */}
                <div className="hidden w-full h-full bg-gradient-to-b from-rose-mid to-rose-warm items-center justify-center flex-col gap-3">
                  <div className="w-28 h-28 rounded-full bg-white/30 flex items-center justify-center">
                    <span className="font-display text-4xl font-light text-rose-deep">EB</span>
                  </div>
                  <p className="text-rose-deep text-sm font-body opacity-70">Add photo to<br/>/src/assets/hero.png</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 rounded-2xl px-5 py-2.5 shadow-xl border border-rose-mid/30 dark:border-rose-deeper/50 whitespace-nowrap">
                <p className="text-xs font-body text-rose-deep dark:text-rose-warm font-medium tracking-wide">
                  🎓 Accra Technical University
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
