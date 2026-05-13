export function EditableText({ value, onChange, editMode, placeholder, className = "", multiline = false, rows = 3 }) {
  if (!editMode) {
    return (
      <span className={className}>
        {value || <span className="opacity-30 italic">{placeholder}</span>}
      </span>
    );
  }

  const base = `w-full bg-rose-light/60 dark:bg-rose-deeper/20 border border-rose-mid dark:border-rose-deeper rounded-xl px-4 py-2.5 text-rose-deep dark:text-rose-warm placeholder-rose-dark/40 dark:placeholder-rose-warm/30 focus:ring-2 focus:ring-rose-deep/40 dark:focus:ring-rose-warm/30 transition-all duration-200 font-body text-sm resize-none`;

  if (multiline) {
    return (
      <textarea
        className={`${base} ${className}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
      />
    );
  }

  return (
    <input
      type="text"
      className={`${base} ${className}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}

export function EditableLabel({ children, editMode }) {
  if (!editMode) return null;
  return (
    <p className="text-xs text-rose-dark/50 dark:text-rose-warm/40 mb-1 font-body tracking-wide">
      {children}
    </p>
  );
}
