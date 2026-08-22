import { Globe, ChevronDown } from "lucide-react";
import { LANGUAGES, useLanguage } from "../context/LanguageContext";

export default function LanguageSelect({ className = "" }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`relative flex items-center gap-2 rounded-full border border-ink-950/20 bg-cream-200 px-3 py-2 text-sm text-ink-950 ${className}`}
    >
      <Globe size={15} className="pointer-events-none shrink-0 text-peach-500" />
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        className="cursor-pointer appearance-none bg-transparent pr-5 text-sm text-ink-950 outline-none"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-3 text-ink-500" />
    </div>
  );
}
