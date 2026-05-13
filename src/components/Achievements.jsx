import { EditableText, EditableLabel } from "./EditableField";

const ICONS = ["🏅", "📚", "🎓", "🌍", "💡", "❤️"];

export default function Achievements({ profile, updateNested, editMode }) {
  return (
    <section id="achievements" className="py-24 bg-rose-blush dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-dark dark:text-rose-warm font-medium font-body">Achievements</span>
          <div className="w-12 h-px bg-rose-mid dark:bg-rose-deeper" />
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-light text-rose-deep dark:text-rose-warm mb-14 leading-tight">
          A legacy of<br /><em className="italic">excellence</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.achievements.map((ach, i) => (
            <div
              key={ach.id}
              className="group relative bg-white dark:bg-gray-800/60 border border-rose-mid/25 dark:border-rose-deeper/40 rounded-2xl p-7 overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-deep/10 dark:hover:shadow-rose-deeper/20 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-20 h-20 rounded-bl-[80px] bg-rose-light/70 dark:bg-rose-deeper/20" />
              <div className="relative z-10 space-y-3">
                <div className="text-2xl">{ICONS[i] || "⭐"}</div>

                <div>
                  <EditableLabel editMode={editMode}>Year</EditableLabel>
                  <EditableText
                    value={ach.year}
                    onChange={(v) => updateNested("achievements", i, "year", v)}
                    editMode={editMode}
                    placeholder="2023"
                    className="text-xs tracking-widest uppercase text-rose-dark dark:text-rose-warm font-body block"
                  />
                </div>

                <div>
                  <EditableLabel editMode={editMode}>Achievement Title</EditableLabel>
                  <EditableText
                    value={ach.title}
                    onChange={(v) => updateNested("achievements", i, "title", v)}
                    editMode={editMode}
                    placeholder="Award or Achievement Name"
                    className="font-display text-xl font-normal text-rose-deep dark:text-rose-warm leading-snug block"
                  />
                </div>

                <div>
                  <EditableLabel editMode={editMode}>Description</EditableLabel>
                  <EditableText
                    value={ach.desc}
                    onChange={(v) => updateNested("achievements", i, "desc", v)}
                    editMode={editMode}
                    placeholder="Brief description of this achievement..."
                    multiline
                    rows={3}
                    className="text-sm text-rose-dark/70 dark:text-rose-mid/70 leading-relaxed font-body font-light block"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
