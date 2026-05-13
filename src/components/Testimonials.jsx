import { EditableText, EditableLabel } from "./EditableField";

export default function Testimonials({ profile, updateNested, editMode }) {
  return (
    <section id="testimonials" className="py-24 bg-rose-light dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs tracking-[0.2em] uppercase text-rose-dark dark:text-rose-warm font-medium font-body">Testimonials</span>
          <div className="w-12 h-px bg-rose-mid dark:bg-rose-deeper" />
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-light text-rose-deep dark:text-rose-warm mb-14 leading-tight">
          Words from<br /><em className="italic">those she's guided</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.testimonials.map((t, i) => (
            <div
              key={t.id}
              className="bg-white dark:bg-gray-800/60 border border-rose-mid/25 dark:border-rose-deeper/40 rounded-2xl p-8 hover:shadow-lg hover:shadow-rose-deep/10 transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="font-display text-6xl text-rose-mid dark:text-rose-deeper leading-none mb-4 select-none">"</div>

              <div className="mb-6">
                <EditableLabel editMode={editMode}>Testimonial message</EditableLabel>
                <EditableText
                  value={t.message}
                  onChange={(v) => updateNested("testimonials", i, "message", v)}
                  editMode={editMode}
                  placeholder="What a student or colleague said about her impact on their life or career..."
                  multiline
                  rows={4}
                  className="text-rose-dark/80 dark:text-rose-mid/80 leading-relaxed text-base font-body font-light italic block"
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-rose-mid/20 dark:border-rose-deeper/30">
                <div className="w-10 h-10 rounded-full bg-rose-mid/40 dark:bg-rose-deeper/40 flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-rose-deep dark:text-rose-warm text-lg font-light">
                    {t.name ? t.name[0] : "?"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <EditableLabel editMode={editMode}>Name</EditableLabel>
                  <EditableText
                    value={t.name}
                    onChange={(v) => updateNested("testimonials", i, "name", v)}
                    editMode={editMode}
                    placeholder="Student / Colleague Name"
                    className="text-sm font-medium text-rose-deep dark:text-rose-warm font-body block"
                  />
                  <EditableLabel editMode={editMode}>Role / Year</EditableLabel>
                  <EditableText
                    value={t.role}
                    onChange={(v) => updateNested("testimonials", i, "role", v)}
                    editMode={editMode}
                    placeholder="e.g. Graduate, 2022"
                    className="text-xs text-rose-dark/60 dark:text-rose-mid/60 font-body block"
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
