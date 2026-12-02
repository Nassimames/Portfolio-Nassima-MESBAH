"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/Avatar";
import { useContent } from "@/context/LocaleContext";

export function ProfileChapter() {
  const { profile, education, ui } = useContent();

  return (
    <section id="profil" className="border-t border-line content-offset py-24">
      <div className="max-w-5xl">
        <p className="chapter-number">01</p>
        <h2 className="font-display text-4xl md:text-5xl">{ui.sectionProfile}</h2>

        <div className="mt-12 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-[88px_minmax(0,1fr)] items-start gap-5 border border-line bg-white p-5 sm:grid-cols-[128px_minmax(0,1fr)] sm:items-center sm:gap-8 sm:p-8"
          >
            <Avatar
              size="md"
              src={profile.avatarPath}
              alt={profile.name}
              className="sm:h-28 sm:w-28"
            />
            <div className="min-w-0">
              <p className="font-display text-2xl sm:text-3xl">{profile.name}</p>
              <p className="mt-1 text-sm font-medium text-[#41675d] sm:text-base">
                {profile.role}
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                {profile.bio.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid gap-6 md:grid-cols-2"
          >
            <div className="border border-line bg-white p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                {ui.languagesTitle}
              </h3>
              <ul className="mt-4 space-y-2">
                {profile.languages.map((l) => (
                  <li key={l.lang} className="flex justify-between border-b border-line py-2 text-sm">
                    <span className="font-medium">{l.lang}</span>
                    <span className="text-ink-muted">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-line bg-white p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                {ui.interestsTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            {ui.educationTitle}
          </h3>
          <div className="mt-6 space-y-0">
            {education.map((edu, i) => (
              <div
                key={edu.degree}
                className={`grid gap-2 border-t border-line py-6 md:grid-cols-[140px_1fr] ${
                  i === education.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="font-mono text-sm text-ink-muted">{edu.period}</span>
                <div>
                  <p className="font-display text-xl">{edu.degree}</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {edu.school} · {edu.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
