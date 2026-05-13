import { EditableText, EditableLabel } from "./EditableField";

export default function About({ profile, update, updateNested, editMode }) {
  return (
    <section id="about" className="py-24 bg-white/70 dark:bg-gray-900/70">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-dark dark:text-rose-warm font-medium font-body">About</span>
          <div className="w-12 h-px bg-rose-mid dark:bg-rose-deeper" />
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-light text-rose-deep dark:text-rose-warm mb-14 leading-tight">
          My philosophy &<br /><em className="italic">vision</em>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
          {/* Philosophy */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-light text-rose-deep dark:text-rose-warm mb-3">Philosophy</h3>
              <EditableLabel editMode={editMode}>Your counseling philosophy</EditableLabel>
              <EditableText
                value={profile.philosophy}
                onChange={(v) => update("philosophy", v)}
                editMode={editMode}
                placeholder="Share your philosophy on student guidance and counseling — what drives your approach and what you believe in..."
                multiline
                rows={5}
                className="text-rose-dark/80 dark:text-rose-mid/80 leading-relaxed text-base font-body font-light"
              />
            </div>

            {/* Decorative quote */}
            {profile.philosophy && !editMode && (
              <blockquote className="pl-5 border-l-2 border-rose-mid dark:border-rose-deeper mt-4">
                <p className="font-display text-xl font-light italic text-rose-deep dark:text-rose-warm leading-snug">
                  "Guiding students to discover their path is my greatest calling."
                </p>
              </blockquote>
            )}
          </div>

          {/* Vision */}
          <div>
            <h3 className="font-display text-2xl font-light text-rose-deep dark:text-rose-warm mb-3">Vision</h3>
            <EditableLabel editMode={editMode}>Your vision for student development</EditableLabel>
            <EditableText
              value={profile.vision}
              onChange={(v) => update("vision", v)}
              editMode={editMode}
              placeholder="Describe your vision for student career development at Accra Technical University and beyond..."
              multiline
              rows={5}
              className="text-rose-dark/80 dark:text-rose-mid/80 leading-relaxed text-base font-body font-light"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {profile.stats.map((stat, i) => (
            <div key={stat.id} className="bg-rose-light dark:bg-rose-deeper/20 border border-rose-mid/30 dark:border-rose-deeper/40 rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-rose-deep/10 transition-all duration-300 hover:-translate-y-1">
              <EditableLabel editMode={editMode}>Number</EditableLabel>
              <EditableText
                value={stat.number}
                onChange={(v) => updateNested("stats", i, "number", v)}
                editMode={editMode}
                placeholder="0+"
                className="font-display text-4xl font-light text-rose-deep dark:text-rose-warm block leading-none mb-2"
              />
              <EditableLabel editMode={editMode}>Label</EditableLabel>
              <EditableText
                value={stat.label}
                onChange={(v) => updateNested("stats", i, "label", v)}
                editMode={editMode}
                placeholder="Label"
                className="text-xs text-rose-dark/70 dark:text-rose-mid/70 tracking-widest uppercase font-body block"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
