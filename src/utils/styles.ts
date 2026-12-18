export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export const cardSurface = (darkMode: boolean, extra = ""): string =>
  cn(
    "rounded-3xl border transition-colors",
    darkMode
      ? "bg-[#1b1d26] border-white/10 text-white"
      : "bg-white border-slate-200/70 text-slate-900 shadow-[0_8px_30px_rgb(75,85,246,0.04)]",
    extra
  );

export const mutedText = (darkMode: boolean): string =>
  darkMode ? "text-slate-400" : "text-slate-500";

export const subtleSurface = (darkMode: boolean, extra = ""): string =>
  cn(
    "border",
    darkMode
      ? "bg-white/5 border-white/10"
      : "bg-[#f6f7fc] border-slate-200/70",
    extra
  );
