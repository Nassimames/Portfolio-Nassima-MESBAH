"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  User,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LogoMark } from "@/components/LogoMark";
import { useContent } from "@/context/LocaleContext";
import { useSidebar } from "@/context/SidebarContext";
import { useActiveChapter } from "@/hooks/useActiveChapter";

const chapterIcons: Record<string, LucideIcon> = {
  cover: BookOpen,
  profil: User,
  parcours: Briefcase,
  projets: FolderKanban,
  "personal-projects": Code2,
  certifs: Award,
  stack: Code2,
  now: Sparkles,
  contact: Mail,
};

function AttentionDot() {
  return (
    <span className="relative inline-flex h-2.5 w-2.5" aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500/60" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
    </span>
  );
}

export function ChapterNav() {
  const [open, setOpen] = useState(false);
  const active = useActiveChapter();
  const { collapsed, toggle } = useSidebar();
  const { profile, chapters, ui } = useContent();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex max-h-dvh flex-col overflow-hidden border-b border-line bg-paper/95 backdrop-blur-md lg:hidden">
        <div className="flex shrink-0 items-center justify-between px-5 py-4">
          <a href="#cover" className="flex items-center gap-2">
            <LogoMark size="sm" />
            <span className="font-display text-lg">{profile.shortName}</span>
          </a>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? ui.collapseMenu : ui.menu}
              aria-expanded={open}
              aria-controls="mobile-chapter-menu"
              className="rounded border border-line p-2"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-chapter-menu"
            aria-label={ui.menu}
            className="hidden-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-line px-5 py-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            {chapters.map((ch) => {
              const Icon = chapterIcons[ch.id] ?? BookOpen;
              return (
                <a
                  key={ch.id}
                  href={ch.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === ch.id ? "location" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
                    active === ch.id
                      ? "bg-ink font-medium text-paper"
                      : "text-ink-soft hover:bg-paper-dark"
                  }`}
                >
                  <span className="relative inline-flex items-center">
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      className={active === ch.id ? "text-paper" : "text-ink-muted"}
                    />
                    {ch.id === "now" && (
                      <span className="absolute -right-2 -top-1">
                        <AttentionDot />
                      </span>
                    )}
                  </span>
                  <span className={`font-mono text-xs ${active === ch.id ? "text-paper/60" : "text-ink-muted"}`}>
                    {ch.number}
                  </span>
                  {ch.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-line bg-paper/95 backdrop-blur transition-[width] duration-300 ease-in-out lg:flex ${
          collapsed ? "w-[4.5rem] px-2 py-8" : "w-56 px-6 py-10"
        }`}
      >
        <div
          className={`mb-6 flex items-center ${collapsed ? "flex-col gap-3" : "justify-between gap-2"}`}
        >
          <a
            href="#cover"
            className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}
            title={chapters[0]?.label}
          >
            <LogoMark size={collapsed ? "sm" : "md"} />
            {!collapsed && (
              <div>
                <p className="font-display text-xl leading-tight">{profile.shortName}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  {ui.portfolioYear}
                </p>
              </div>
            )}
          </a>

          {!collapsed && (
            <button
              type="button"
              onClick={toggle}
              aria-label={ui.collapseMenu}
              className="rounded border border-line p-1.5 text-ink-muted transition hover:border-ink hover:text-ink"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className={`mb-4 ${collapsed ? "flex justify-center" : ""}`}>
          <LanguageSwitcher collapsed={collapsed} />
        </div>

        {collapsed && (
          <button
            type="button"
            onClick={toggle}
            aria-label={ui.expandMenu}
            className="mb-4 flex justify-center rounded border border-line p-1.5 text-ink-muted transition hover:border-ink hover:text-ink"
          >
            <ChevronRight size={16} strokeWidth={1.75} />
          </button>
        )}

        <nav
          aria-label={ui.menu}
          className="hidden-scrollbar min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain lg:flex"
        >
          {chapters.map((ch) => {
            const Icon = chapterIcons[ch.id] ?? BookOpen;
            const isActive = active === ch.id;

            return (
              <a
                key={ch.id}
                href={ch.href}
                title={collapsed ? ch.label : undefined}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-center rounded transition ${
                  collapsed ? "justify-center px-2 py-2.5" : "gap-3 px-2 py-2 text-sm"
                } ${
                  isActive
                    ? "bg-ink text-paper"
                    : "text-ink-soft hover:bg-paper-dark"
                }`}
              >
                <span className="relative inline-flex items-center">
                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    className={isActive ? "text-paper" : "text-ink-muted group-hover:text-ink"}
                  />
                  {ch.id === "now" && (
                    <span className="absolute -right-2 -top-1">
                      <AttentionDot />
                    </span>
                  )}
                </span>
                {!collapsed && (
                  <>
                    <span className="font-mono text-xs opacity-60">{ch.number}</span>
                    <span>{ch.label}</span>
                  </>
                )}
              </a>
            );
          })}
        </nav>

        <div className={`mt-auto flex items-center ${collapsed ? "flex-col gap-1.5" : "gap-2"}`}>
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            title={ui.downloadCv}
            aria-label={ui.downloadCv}
            className={`border border-line bg-white transition hover:bg-ink hover:text-paper ${
              collapsed
                ? "flex items-center justify-center p-2"
                : "min-w-0 flex-1 px-2 py-2 text-center text-[10px] uppercase tracking-wider"
            }`}
          >
            <span className={collapsed ? "sr-only" : ""}>{ui.downloadCv}</span>
            {collapsed && <Download size={16} strokeWidth={1.75} aria-hidden="true" />}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            title={ui.githubLabel}
            aria-label={ui.githubLabel}
            className={`flex items-center justify-center border border-line bg-white text-ink-muted transition hover:border-ink hover:bg-ink hover:text-paper ${
              collapsed ? "p-2" : "p-2.5"
            }`}
          >
            <Github size={collapsed ? 16 : 18} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title={ui.linkedinLabel}
            aria-label={ui.linkedinLabel}
            className={`flex items-center justify-center border border-line bg-white text-ink-muted transition hover:border-ink hover:bg-ink hover:text-paper ${
              collapsed ? "p-2" : "p-2.5"
            }`}
          >
            <Linkedin size={collapsed ? 16 : 18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}
