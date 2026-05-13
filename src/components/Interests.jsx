import { EditableText, EditableLabel } from "./EditableField";

// ✏️ WRITE YOUR MESSAGE HERE — she will always see this, it cannot be edited by her
const MOTHERS_DAY_MESSAGE = `Happy Mother's Day. You didn't have to help me. You had no obligation to care for me. But you did. When I was about to complete university and struggling with my project work, you held me together. You checked on me. You made sure I ate. You made sure I got a place to lay my head during that period. That kind of love stays with a person forever. Thank you for being a mother to me during that period.

 💐`;

export default function Interests({ profile, update, editMode }) {
  const hobbyList = profile.hobbies
    ? profile.hobbies.split(",").map((h) => h.trim()).filter(Boolean)
    : [];

  const defaultHobbies = ["Reading", "Gardening", "Cooking", "Travelling", "Music", "Faith", "Family", "Writing"];

  const displayHobbies = hobbyList.length > 0 ? hobbyList : defaultHobbies;

  const hobbyIcons = {
    reading: "📚", gardening: "🌱", cooking: "🍳", travelling: "✈️",
    music: "🎵", faith: "🙏", family: "👨‍👩‍👧", writing: "✍️",
    community: "🌍", prayer: "🙏", church: "⛪", research: "🔬",
  };

  const getIcon = (hobby) => {
    const key = hobby.toLowerCase();
    return hobbyIcons[key] || "✨";
  };

  return (
    <>
      {/* Interests */}
      <section id="interests" className="py-24 bg-white/70 dark:bg-gray-950/70">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs tracking-[0.2em] uppercase text-rose-dark dark:text-rose-warm font-medium font-body">Interests</span>
            <div className="w-12 h-px bg-rose-mid dark:bg-rose-deeper" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-light text-rose-deep dark:text-rose-warm mb-6 leading-tight">
            Beyond the<br /><em className="italic">office</em>
          </h2>

          {editMode && (
            <div className="mb-8">
              <EditableLabel editMode={editMode}>Hobbies & Interests (comma-separated)</EditableLabel>
              <EditableText
                value={profile.hobbies}
                onChange={(v) => update("hobbies", v)}
                editMode={editMode}
                placeholder="Reading, Gardening, Cooking, Travelling, Music, Family..."
                className="text-rose-dark/80 dark:text-rose-mid/80"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-8">
            {displayHobbies.map((hobby) => (
              <div
                key={hobby}
                className="flex items-center gap-2.5 bg-rose-light dark:bg-rose-deeper/20 border border-rose-mid/30 dark:border-rose-deeper/40 rounded-full px-5 py-2.5 hover:bg-rose-mid/30 dark:hover:bg-rose-deeper/40 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
              >
                <span className="text-lg">{getIcon(hobby)}</span>
                <span className="text-sm text-rose-deep dark:text-rose-warm font-body font-light tracking-wide">{hobby}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mother's Day Tribute */}
      <section className="py-24 bg-gradient-to-br from-rose-deep to-rose-deeper dark:from-gray-900 dark:to-rose-deeper/80 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {["top-8 left-8", "top-8 right-8", "bottom-8 left-8", "bottom-8 right-8", "top-1/2 left-4", "top-1/2 right-4"].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-4xl`}>🌸</div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <div className="text-5xl mb-6">💐</div>
          <p className="text-xs tracking-[0.3em] uppercase text-rose-mid mb-4 font-body">Happy Mother's Day</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-10 leading-tight italic">
            A message from the heart
          </h2>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <p className="font-display text-xl md:text-2xl font-light italic text-white leading-relaxed">
              {MOTHERS_DAY_MESSAGE}
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-rose-mid/50" />
              <span className="text-rose-mid text-sm font-body tracking-widest uppercase">With Love</span>
              <div className="w-12 h-px bg-rose-mid/50" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
