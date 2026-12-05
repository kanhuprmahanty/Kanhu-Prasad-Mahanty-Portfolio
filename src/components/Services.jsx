
import { useEffect } from 'react';

import {
    Server,
    Monitor,
    Workflow,
    Database,
    Network,
    Layers3,
    ArrowUpRight,
    Sparkles,
} from 'lucide-react';

import SectionHeading from './SectionHeading';
import { services } from '../data/skills';

const icons = [
    Server,
    Monitor,
    Workflow,
    Database,
    Network,
    Layers3,
];

export default function Services() {
    useEffect(() => {
        const elements = document.querySelectorAll(
            '#services .service-reveal'
        );

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (reducedMotion || !('IntersectionObserver' in window)) {
            elements.forEach((element) =>
                element.classList.add('service-visible')
            );
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('service-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -30px 0px',
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="services"
            aria-label="Development services and capabilities"
            className="relative isolate overflow-hidden px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
        >
            <style>{`
                #services .service-reveal {
                    opacity: 0;
                    transform: translateY(22px);
                    transition:
                        opacity 700ms ease,
                        transform 700ms cubic-bezier(.2,.7,.2,1);
                    transition-delay: var(--delay, 0ms);
                }

                #services .service-reveal.service-visible {
                    opacity: 1;
                    transform: translateY(0);
                }

                #services .service-card {
                    transition:
                        transform 350ms ease,
                        border-color 350ms ease,
                        background-color 350ms ease,
                        box-shadow 350ms ease;
                }

                #services .service-card:hover {
                    transform: translateY(-6px);
                    border-color: rgba(167,139,250,.32);
                    background-color: rgba(255,255,255,.045);
                    box-shadow: 0 18px 45px rgba(91,33,182,.10);
                }

                #services .service-icon {
                    transition:
                        transform 350ms ease,
                        background-color 350ms ease,
                        color 350ms ease;
                }

                #services .service-card:hover .service-icon {
                    transform: scale(1.08) rotate(-5deg);
                    background-color: rgba(139,92,246,.17);
                    color: #ddd6fe;
                }

                #services .service-arrow {
                    transition: transform 300ms ease;
                }

                #services .service-card:hover .service-arrow {
                    transform: translate(3px,-3px);
                }

                @media (prefers-reduced-motion: reduce) {
                    #services .service-reveal {
                        opacity: 1;
                        transform: none;
                        transition: none;
                    }

                    #services .service-card,
                    #services .service-icon,
                    #services .service-arrow {
                        transition: none;
                    }
                }
            `}</style>

            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-72 w-72 rounded-full bg-violet-600/[0.07] blur-[110px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-72 w-72 rounded-full bg-blue-600/[0.05] blur-[110px]" />

            <div className="mx-auto max-w-6xl">

                {/* Heading */}
                <div className="service-reveal">
                    <SectionHeading
                        eyebrow="What I Do"
                        title="Turning Ideas Into Practical Software."
                        text="I focus on developing complete software solutions, from backend functionality and API integration to responsive user interfaces and structured application architecture."
                    />
                </div>

                {/* Introduction */}
                <div
                    className="service-reveal mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                    style={{ '--delay': '100ms' }}
                >
                    <div>
                        <div className="flex items-center gap-2">
                            <Sparkles
                                size={15}
                                className="text-violet-300"
                            />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-300">
                                Development Capabilities
                            </span>
                        </div>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                            My work focuses on connecting application
                            components to create useful, maintainable
                            and reliable software.
                        </p>
                    </div>

                    <span className="text-xs text-zinc-600">
                        {String(services.length).padStart(2, '0')} Capabilities
                    </span>
                </div>

                {/* Services */}
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    {services.map(([title, description], index) => {
                        const Icon = icons[index % icons.length];

                        return (
                            <article
                                key={title}
                                className="service-reveal service-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
                                style={{
                                    '--delay': `${index * 90}ms`,
                                }}
                            >
                                {/* Hover glow */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-500/[0.08] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                                />

                                <div className="relative">

                                    {/* Icon */}
                                    <div className="flex items-center justify-between">
                                        <div className="service-icon flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/[0.07] text-violet-300">
                                            <Icon size={20} />
                                        </div>

                                        <span className="text-xs font-medium tracking-widest text-zinc-700">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <h3 className="mt-7 text-base font-semibold tracking-tight text-zinc-100">
                                        {title}
                                    </h3>

                                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-zinc-500">
                                        {description}
                                    </p>

                                    {/* Footer */}
                                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                                        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600">
                                            What I Build
                                        </span>

                                        <ArrowUpRight
                                            size={16}
                                            className="service-arrow text-violet-300"
                                        />
                                    </div>
                                </div>

                                {/* Accent */}
                                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-blue-400 transition-all duration-500 group-hover:w-full" />
                            </article>
                        );
                    })}

                </div>

                {/* Closing statement */}
                <div
                    className="service-reveal mt-7 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    style={{ '--delay': '200ms' }}
                >
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-200">
                            From individual components to complete applications.
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-zinc-500">
                            Focused on building solutions that are functional,
                            maintainable and designed around real requirements.
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-violet-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,.7)]" />
                        Full Stack Development
                    </div>
                </div>

            </div>
        </section>
    );
}
