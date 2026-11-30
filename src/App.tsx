/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  AVATAR_IMAGE,
  CONTACT_INFO,
  DISCIPLINES,
  HERO_COLLAGE_PHOTOS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  STUDIO_SWATCHES,
} from './data/portfolioData';
import {
  CollagePackagingArt,
  CollageWoodlandArt,
  ResilientImage,
} from './components/CollageVectorArt';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';

type FilterOption = 'all' | ProjectCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'illustration', label: 'Illustration' },
  { id: 'branding', label: 'Branding' },
  { id: 'print', label: 'Print' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectItem['id'] | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedEmailInline, setCopiedEmailInline] = useState(false);
  const [copiedPhoneInline, setCopiedPhoneInline] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const selectedProject = PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const featuredProject = filteredProjects.find((p) => p.featured);
  const gridProjects = filteredProjects.filter((p) => !p.featured);

  const handleCopySwatch = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1800);
    } catch {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1800);
    }
  };

  const handleCopyEmailInline = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmailInline(true);
      setTimeout(() => setCopiedEmailInline(false), 2000);
    } catch {
      setContactOpen(true);
    }
  };

  const handleCopyPhoneInline = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phone);
      setCopiedPhoneInline(true);
      setTimeout(() => setCopiedPhoneInline(false), 2000);
    } catch {
      setContactOpen(true);
    }
  };

  const handleJumpToDiscipline = (filter: FilterOption) => {
    setActiveFilter(filter);
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openContactWithSubject = (subject = '') => {
    setSelectedProjectId(null);
    setContactSubject(subject);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container-lowest text-light-on-surface">
      {/* Top Navigation (3-zone contract) */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-aqua-brush text-light-primary font-headline text-xl leading-none">
              G
            </span>
            <span className="font-headline text-[28px] leading-[34px] text-light-primary tracking-tight">
              GIVANLY.TORAR
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#work"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Selected Work
            </a>
            <a
              href="#contact"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openContactWithSubject('')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-2 font-label text-sm shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              mail
            </span>
            <span>Say Hello</span>
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Collage Section */}
        <section className="bg-light-surface-container-lowest pt-8 pb-16 px-6 sm:px-8">
          <div className="max-w-5xl mx-auto relative">
            {/* 4-Panel Artwork Collage */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="rounded-[24px] overflow-hidden border-4 border-light-surface-container-lowest shadow-md bg-light-surface-container-low h-44 md:h-60">
                <ResilientImage
                  src={HERO_COLLAGE_PHOTOS.editorial.src}
                  alt={HERO_COLLAGE_PHOTOS.editorial.alt}
                  fallbackTitle={HERO_COLLAGE_PHOTOS.editorial.label}
                />
              </div>

              <div className="rounded-[24px] overflow-hidden border-4 border-light-surface-container-lowest shadow-md bg-light-surface-container-low h-44 md:h-60">
                <ResilientImage
                  src={HERO_COLLAGE_PHOTOS.astronaut.src}
                  alt={HERO_COLLAGE_PHOTOS.astronaut.alt}
                  fallbackTitle={HERO_COLLAGE_PHOTOS.astronaut.label}
                />
              </div>

              <div className="rounded-[24px] overflow-hidden border-4 border-light-surface-container-lowest shadow-md bg-swatch-peach/30 h-44 md:h-60">
                <CollagePackagingArt />
              </div>

              <div className="rounded-[24px] overflow-hidden border-4 border-light-surface-container-lowest shadow-md bg-light-primary h-44 md:h-60">
                <CollageWoodlandArt />
              </div>
            </div>

            {/* Centered Overlapping PORTFOLIO Sticker Emblem + Name Badge */}
            <div className="relative md:absolute md:inset-0 flex flex-col items-center justify-center pointer-events-none mt-6 md:mt-0">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="bg-light-surface-container-lowest rounded-full px-8 py-2 shadow-xl border-4 border-light-surface-container-lowest -rotate-2">
                  <h1 className="font-display text-[38px] leading-[42px] md:text-[72px] md:leading-[76px] text-light-primary-container tracking-[-0.5px] select-none text-balance">
                    PORTFOLIO
                  </h1>
                </div>

                <div className="inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 bg-aqua-brush text-light-primary rounded-full px-7 py-1.5 shadow-md -rotate-1 border-2 border-light-surface-container-lowest">
                  <span className="font-headline text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] whitespace-nowrap">
                    GIVANLY TORAR
                  </span>
                  <span className="hidden sm:inline font-body text-xs text-light-primary-container" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-body text-sm text-light-primary-container whitespace-nowrap">
                    Graphic Design Student
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section (Ruled Paper Background) */}
        <section
          id="about"
          className="paper-ruled bg-light-surface-container-lowest border-t border-light-outline-variant py-16 px-6 sm:px-8"
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Illustrated Avatar + Interactive Color Swatches */}
            <div className="md:col-span-5 flex flex-col items-center md:items-start gap-4">
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-[32px] overflow-hidden bg-light-secondary-container border-4 border-light-surface-container-lowest shadow-md">
                <ResilientImage
                  src={AVATAR_IMAGE.src}
                  alt={AVATAR_IMAGE.alt}
                  fallbackTitle="Givanly Torar"
                />
              </div>

              {/* Signature Studio Palette Swatches */}
              <div className="flex items-center gap-2 pl-1" aria-label="Portfolio signature color palette">
                {STUDIO_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => handleCopySwatch(swatch.hex)}
                    title={`Copy ${swatch.name} (${swatch.hex})`}
                    aria-label={`Copy ${swatch.name} hex color ${swatch.hex}`}
                    className={`w-5 h-5 rounded-[4px] ${swatch.className} shadow-sm transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer`}
                  />
                ))}
                {copiedHex && (
                  <span className="font-mono text-xs text-light-secondary ml-1.5">
                    Copied {copiedHex}
                  </span>
                )}
              </div>
            </div>

            {/* Right: About Brush Badge + Bio + Contact Handles */}
            <div className="md:col-span-7 flex flex-col items-start gap-6">
              <div className="inline-block bg-aqua-brush text-light-primary rounded-full px-6 py-1 -rotate-1 shadow-sm">
                <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px]">
                  About
                </h2>
              </div>

              <p className="font-body text-base leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
                Hi, I&apos;m <strong className="text-light-primary font-normal">Givanly Gracia Alinsky Torar</strong> — you
                can call me Givanly. I&apos;m a college graphic design student exploring brand identities, editorial
                illustration, and tactile print systems. Between studio classes and late-night sketchbook sessions, I
                love turning everyday ideas into bold visual stories.
              </p>

              {/* Contact Links (Instagram & Gmail) */}
              <div className="flex flex-col gap-2.5">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 text-light-primary hover:text-light-secondary transition-colors duration-150 group w-fit"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-light-secondary-container text-light-on-secondary-container group-hover:bg-aqua-brush transition-colors duration-150">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                    </svg>
                  </span>
                  <span className="font-body text-base">{CONTACT_INFO.instagramHandle}</span>
                </a>

                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openContactWithSubject('');
                    }}
                    className="inline-flex items-center gap-4 text-light-primary hover:text-light-secondary transition-colors duration-150 group"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-light-secondary-container text-light-on-secondary-container group-hover:bg-aqua-brush transition-colors duration-150">
                      <span className="material-symbols-outlined text-xl" aria-hidden="true">
                        mail
                      </span>
                    </span>
                    <span className="font-body text-base">{CONTACT_INFO.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmailInline}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 text-xs font-label text-light-secondary hover:text-light-primary px-2 py-1 rounded-md transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      {copiedEmailInline ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedEmailInline ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-4 text-light-primary hover:text-light-secondary transition-colors duration-150 group"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-2xl bg-light-secondary-container text-light-on-secondary-container group-hover:bg-aqua-brush transition-colors duration-150">
                      <span className="material-symbols-outlined text-xl" aria-hidden="true">
                        call
                      </span>
                    </span>
                    <span className="font-body text-base tabular-nums">{CONTACT_INFO.phone}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyPhoneInline}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 text-xs font-label text-light-secondary hover:text-light-primary px-2 py-1 rounded-md transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      {copiedPhoneInline ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedPhoneInline ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Discipline Quick-Jump Links */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-xs text-light-on-surface-variant font-label">
                {DISCIPLINES.map((discipline, idx) => (
                  <React.Fragment key={discipline.label}>
                    <button
                      type="button"
                      onClick={() => handleJumpToDiscipline(discipline.filter)}
                      className="hover:text-light-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {discipline.label}
                    </button>
                    {idx < DISCIPLINES.length - 1 && (
                      <span className="text-light-outline-variant" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work Section (Graph Paper Background) */}
        <section
          id="work"
          className="paper-grid bg-light-surface border-t border-light-outline-variant py-16 px-6 sm:px-8"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            {/* Section Header + Filter Tabs */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="inline-block bg-aqua-brush text-light-primary rounded-full px-6 py-1 -rotate-1 shadow-sm">
                  <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px]">
                    Selected Work
                  </h2>
                </div>
                <span className="font-body text-xs text-light-on-surface-variant hidden sm:inline tabular-nums">
                  2024 – 2026
                </span>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter projects by discipline"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFilter(tab.id)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 font-label text-sm transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary shadow-sm'
                          : 'bg-light-secondary-container text-light-on-secondary-container hover:bg-aqua-brush'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Showcase Card: E-Money Tap-Card Series */}
            {featuredProject && (
              <article className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProjectId(featuredProject.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProjectId(featuredProject.id);
                    }
                  }}
                  aria-label={`Open case study for ${featuredProject.title}`}
                  className="lg:col-span-7 bg-light-surface-container-low h-64 lg:h-full min-h-[280px] cursor-pointer overflow-hidden group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <ResilientImage
                    src={featuredProject.image}
                    alt={featuredProject.imageAlt}
                    fallbackTitle={featuredProject.title}
                    className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <span className="font-body text-xs text-light-secondary">
                      {featuredProject.kicker}
                    </span>
                    <h3 className="font-headline text-[32px] leading-[38px] text-light-primary">
                      {featuredProject.title}
                    </h3>
                    <p className="font-body text-sm leading-[22px] text-light-on-surface-variant text-pretty">
                      {featuredProject.summary}
                    </p>
                  </div>
                  <footer className="flex items-center justify-between gap-4 pt-3 border-t border-light-outline-variant">
                    <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                      {featuredProject.editionNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(featuredProject.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-5 py-1.5 font-label text-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Case Study</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            )}

            {/* Two-Column Project Grid */}
            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {gridProjects.map((project) => (
                  <article
                    key={project.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProjectId(project.id);
                      }
                    }}
                    className="h-full rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant shadow-md overflow-hidden flex flex-col transition-transform duration-150 ease-out hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer group"
                  >
                    <div className="h-56 bg-light-surface-container-low overflow-hidden">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="font-body text-xs text-light-secondary">
                          {project.kicker}
                        </span>
                        <h3 className="font-title text-xl leading-[28px] text-light-primary">
                          {project.title}
                        </h3>
                        <p className="font-body text-sm leading-[22px] text-light-on-surface-variant text-pretty">
                          {project.summary}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                        <span className="font-body text-xs text-light-on-surface-variant tabular-nums">
                          {project.editionNote}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-label text-sm text-light-primary group-hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0">
                          <span>Inspect</span>
                          <span className="material-symbols-outlined text-base" aria-hidden="true">
                            open_in_new
                          </span>
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Contact / Closing Band */}
        <section
          id="contact"
          className="bg-light-surface-container-lowest border-t border-light-outline-variant py-16 px-6 sm:px-8"
        >
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <div className="inline-block bg-aqua-brush text-light-primary rounded-full px-6 py-1 -rotate-1 shadow-sm">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px]">
                Let&apos;s Work Together
              </h2>
            </div>

            <p className="font-body text-base leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
              Open for internships, student collaborations, and freelance illustration or branding projects. Drop a note
              anytime.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openContactWithSubject('Studio Collaboration Inquiry')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-sm shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  mail
                </span>
                <span>{CONTACT_INFO.email}</span>
              </button>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary-container text-light-on-secondary-container px-6 py-2.5 font-label text-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-aqua-brush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 tabular-nums"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  call
                </span>
                <span>{CONTACT_INFO.phone}</span>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary-container text-light-on-secondary-container px-6 py-2.5 font-label text-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-aqua-brush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span>Follow @{CONTACT_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-6 px-6 sm:px-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span className="font-body text-xs text-light-on-surface-variant">
            © 2026 Givanly Gracia Alinsky Torar — Graphic Design Student
          </span>
          <span className="font-body text-xs text-light-on-surface-variant">
            Crafted with Studio Sketchbook
          </span>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        allProjects={PROJECTS}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={(id) => setSelectedProjectId(id)}
        onInquire={(projectTitle) => openContactWithSubject(`Project Inquiry: ${projectTitle}`)}
      />

      {/* Studio Contact Modal */}
      <ContactModal
        isOpen={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
