
import { useEffect } from 'react';

import {
    Code2,
    Layers,
    Database,
    Wrench,
    ArrowUpRight,
    Sparkles,
} from 'lucide-react';

import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/skills';

const icons = [Code2, Layers, Database, Wrench];

export default function Skills() {
    useEffect(() => {
        const section = document.querySelector('#skills');

        if (!section) return;

        const elements = section.querySelectorAll('.skill-reveal');

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (reducedMotion || !('IntersectionObserver' in window)) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('skill-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.05,
                rootMargin: '0px 0px 0px 0px',
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="skills"
            aria-label="Technical skills and technologies"
            className="relative isolate overflow-hidden border-y border-white/[0.05] bg-white/[0.012] px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
        >
            <style>{`
                /* Content is always visible */
                #skills .skill-reveal {
                    opacity: 1;
                    transform: translateY(0);
                }

                /* Animation is an enhancement */
                #skills .skill-reveal.skill-visible {
                    animation: skill-enter 650ms cubic-bezier(.2,.7,.2,1) both;
                    animation-delay: var(--delay, 0ms);
                }

                @keyframes skill-enter {
                    from {
                        opacity: .65;
                        transform: translateY(16px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                #skills .skill-card {
                    transition:
                        transform 350ms ease,
                        border-color 350ms ease,
                        background-color 350ms ease,
                        box-shadow 350ms ease;
                }

                #skills .skill-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(167,139,250,.30);
                    background-color: rgba(255,255,255,.045);
                    box-shadow: 0 16px 45px rgba(91,33,182,.09);
                }

                #skills .skill-icon {
                    transition:
                        transform 350ms ease,
                        background-color 350ms ease,
                        color 350ms ease;
                }

                #skills .skill-card:hover .skill-icon {
                    transform: rotate(-5deg) scale(1.08);
                    background-color: rgba(139,92,246,.17);
                    color: #ddd6fe;
                }

                #skills .skill-tag {
                    transition:
                        color 250ms ease,
                        border-color 250ms ease,
                        background-color 250ms ease;
                }

                #skills .skill-tag:hover {
                    color: #ddd6fe;
                    border-color: rgba(167,139,250,.35);
                    background-color: rgba(139,92,246,.12);
                }

                @media (prefers-reduced-motion: reduce) {
                    #skills .skill-reveal,
                    #skills .skill-reveal.skill-visible {
                        opacity: 1;
                        transform: none;
                        animation: none;
                    }

                    #skills .skill-card,
                    #skills .skill-icon,
                    #skills .skill-tag {
                        transition: none;
                    }
                }
            `}</style>

            <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-72 w-72 rounded-full bg-violet-600/[0.06] blur-[110px]" />

            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <div className="skill-reveal">
                    <SectionHeading
                        eyebrow="Technical Stack"
                        title="Technologies Behind My Work."
                        text="A collection of programming languages, frameworks, databases and development tools I use while building software applications."
                    />
                </div>

                {/* Introduction */}
                <div
                    className="skill-reveal mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                    style={{ '--delay': '100ms' }}
                >
                    <div>
                        <div className="flex items-center gap-2">
                            <Code2 size={15} className="text-violet-300" />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-300">
                                My Technical Toolkit
                            </span>
                        </div>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                            Organized by technology area, covering the
                            tools and frameworks used across my development work.
                        </p>
                    </div>

                    <span className="text-xs text-zinc-600">
                        {String(skillGroups.length).padStart(2, '0')} Categories
                    </span>
                </div>

                {/* Skill categories */}
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {skillGroups.map((group, index) => {
                        const Icon = icons[index % icons.length];

                        return (
                            <article
                                key={group.title}
                                className="skill-reveal skill-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b12]/80 p-5 sm:p-6"
                                style={{
                                    '--delay': `${index * 100}ms`,
                                }}
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-500/[0.07] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                                />

                                <div className="relative">

                                    {/* Header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="skill-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.07] text-violet-300">
                                                <Icon size={20} />
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-semibold text-zinc-100">
                                                    {group.title}
                                                </h3>

                                                <p className="mt-1 text-[10px] text-zinc-500">
                                                    Technology Category
                                                </p>
                                            </div>
                                        </div>

                                        <span className="text-xs font-medium tracking-widest text-zinc-700">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    {/* Divider */}
                                    <div className="my-5 h-px bg-gradient-to-r from-violet-400/20 via-white/[0.06] to-transparent" />

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((item) => (
                                            <span
                                                key={item}
                                                className="skill-tag cursor-default rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-[11px] font-medium text-zinc-300"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Footer */}
                                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                                        <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-zinc-600">
                                            Technical Toolkit
                                        </span>

                                        <ArrowUpRight
                                            size={15}
                                            className="text-violet-300/50 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-200"
                                        />
                                    </div>
                                </div>

                                {/* Accent */}
                                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-blue-400 transition-all duration-500 group-hover:w-full" />
                            </article>
                        );
                    })}
                </div>

                {/* Learning roadmap */}
                <div
                    className="skill-reveal mt-7 rounded-2xl border border-violet-400/10 bg-violet-400/[0.035] p-5 sm:p-6"
                    style={{ '--delay': '200ms' }}
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.07] text-violet-300">
                                <Sparkles size={18} />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-zinc-200">
                                    Currently Exploring
                                </h3>

                                <p className="mt-1 max-w-md text-xs leading-5 text-zinc-500">
                                    Expanding my knowledge and strengthening
                                    my software engineering fundamentals.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 sm:justify-end">
                            {[
                                'Data Structures & Algorithms',
                                'AWS',
                                'Generative AI',
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-violet-400/15 bg-violet-400/[0.07] px-3 py-1.5 text-[10px] font-medium text-violet-200"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
