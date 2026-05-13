import { EditableText, EditableLabel } from "./EditableField";

export default function Footer({ profile, update, editMode }) {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white/70 py-16 text-center">
      <p className="font-display text-3xl font-light text-white tracking-wide mb-2">
        {profile.name}
      </p>
      <p className="text-sm tracking-widest uppercase mb-2 font-body font-light text-white/50">
        {profile.title}
      </p>
      <p className="text-sm mb-10 font-body font-light text-white/40">
        {profile.university}
      </p>

      <div className="flex flex-wrap gap-6 justify-center mb-10">
        {editMode ? (
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div>
              <EditableLabel editMode={editMode}>Email</EditableLabel>
              <EditableText
                value={profile.email}
                onChange={(v) => update("email", v)}
                editMode={editMode}
                placeholder="your@email.com"
                className="text-white/70"
              />
            </div>
            <div>
              <EditableLabel editMode={editMode}>LinkedIn URL</EditableLabel>
              <EditableText
                value={profile.linkedin}
                onChange={(v) => update("linkedin", v)}
                editMode={editMode}
                placeholder="linkedin.com/in/yourprofile"
                className="text-white/70"
              />
            </div>
          </div>
        ) : (
          <>
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-200 font-body">
                Email
              </a>
            )}
            {profile.linkedin && (
              <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-200 font-body">
                LinkedIn
              </a>
            )}
            <a href="#" className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-200 font-body">
              Accra Technical University
            </a>
          </>
        )}
      </div>

      <div className="w-10 h-px bg-white/15 mx-auto mb-8" />
      <p className="text-xs text-white/25 font-body font-light tracking-wide">
        Made with ❤️  Happy Mother's Day 🌸
      </p>
    </footer>
  );
}
