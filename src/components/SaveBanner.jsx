export default function SaveBanner({ editMode, save, saved, reset }) {
  if (!editMode) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-white dark:bg-gray-800 border border-rose-mid/40 dark:border-rose-deeper/60 rounded-2xl px-5 py-3 shadow-2xl shadow-rose-deep/20 animate-fade-up">
      <span className="text-xs text-rose-dark dark:text-rose-warm font-body">
        {saved ? "✅ Saved to your browser!" : "📝 Editing mode — changes auto-save"}
      </span>
      <button
        onClick={save}
        className="px-4 py-1.5 rounded-xl bg-rose-deep text-white text-xs font-body font-medium hover:bg-rose-deeper transition-colors duration-200"
      >
        Save Now
      </button>
      <button
        onClick={reset}
        className="text-xs text-rose-dark/40 dark:text-rose-warm/30 hover:text-rose-dark dark:hover:text-rose-warm font-body transition-colors duration-200"
      >
        Reset
      </button>
    </div>
  );
}
