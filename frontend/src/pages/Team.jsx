import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import PageHeader from "../components/PageHeader";

const AVATAR_COLORS = ["bg-peach-400", "bg-sage-400", "bg-blush-400", "bg-lavender-400"];

function XIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const TEAM = [
  {
    name: "Bhargav Mule",
    role: "Backend & RAG pipeline",
    initials: "BM",
    links: { twitter: "https://x.com/bhargav16exdd" },
  },
  {
    name: "Anjali Singh",
    role: "Frontend & UI design",
    initials: "AS",
    links: { twitter: "https://x.com/anjalisinggh12" },
  },
];

export default function Team() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-32 pt-16">
      <PageHeader
        eyebrow="HH Goa 2026 · #RAGInGoa"
        title="The team"
        italicTitle="behind it."
        description="Built end-to-end for the Voice-Enabled RAG shortlisting task."
      />

      <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
        {TEAM.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className="card group p-6 text-center transition-transform hover:-translate-y-1 hover:shadow-sticker"
          >
            <div
              className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-ink-950 text-xl font-semibold text-ink-950 ${
                AVATAR_COLORS[index % AVATAR_COLORS.length]
              }`}
            >
              {member.initials}
            </div>
            <h3 className="font-display text-lg font-medium text-ink-950">{member.name}</h3>
            <p className="mt-1 text-sm text-ink-500">{member.role}</p>
            <div className="mt-4 flex justify-center gap-3">
              {member.links.github && (
                <a
                  href={member.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-950/20 text-ink-500 transition-colors hover:border-ink-950 hover:text-ink-950"
                >
                  <Github size={14} />
                </a>
              )}
              {member.links.linkedin && (
                <a
                  href={member.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-950/20 text-ink-500 transition-colors hover:border-ink-950 hover:text-ink-950"
                >
                  <Linkedin size={14} />
                </a>
              )}
              {member.links.twitter && (
                <a
                  href={member.links.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-950/20 text-ink-500 transition-colors hover:border-ink-950 hover:text-ink-950"
                >
                  <XIcon size={13} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
