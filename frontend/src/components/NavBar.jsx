import { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AudioLines, Menu, X } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/console", label: "Console" },
  { to: "/architecture", label: "Architecture" },
  { to: "/performance", label: "Performance" },
  { to: "/team", label: "Team" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-4 z-50 mx-auto max-w-6xl px-4">
      <header className="card flex items-center justify-between gap-4 px-5 py-3">
        <NavLink to="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink-950 bg-lavender-400">
            <AudioLines size={16} className="text-ink-950" />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-ink-950">
            Vaani
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 rounded-full border border-ink-950/15 bg-cream-200 p-1 md:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `pill-tab px-4 py-1.5 ${
                  isActive ? "active text-ink-950" : "text-ink-500 hover:text-ink-950"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <NavLink
            to="/console"
            className="btn-sticker hidden bg-lavender-400 px-4 py-2 text-sm text-ink-950 sm:inline-flex"
          >
            Try it
          </NavLink>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="btn-sticker flex h-10 w-10 items-center justify-center bg-cream-50 text-ink-950 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="card mt-2 flex flex-col gap-1 p-2 md:hidden"
          >
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive ? "bg-lavender-300 text-ink-950" : "text-ink-500 hover:text-ink-950"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
