
import { useEffect, useState } from 'react';
import {
    ArrowUpRight,
    ExternalLink,
    Github,
    X,
    Code2,
    Layers3,
    Sparkles,
    ChevronRight,
    Terminal
} from 'lucide-react';

import SectionHeading from './SectionHeading';
import { projects } from '../data/projects';

export default function Projects() {
    const [selected, setSelected] = useState(null);

    // Close modal using Escape and prevent background scrolling
    useEffect(() => {
        if (!selected) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSelected(null);
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selected]);

    return (
        <section
            id="projects"
            className="relative overflow-hidden px-5 py-20 sm:py-24"
        >
            {/* Background Atmosphere */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">

                <div className="
                    absolute -right-40 top-20
                    h-80 w-80 rounded-full
                    bg-violet-600/[0.07]
                    blur-[110px]
                " />

                <div className="
                    absolute -left-40 bottom-10
                    h-72 w-72 rounded-full
                    bg-fuchsia-600/[0.05]
                    blur-[110px]
                " />

            </div>

            <div className="relative mx-auto max-w-[900px]">

                {/* Section Heading */}
                <SectionHeading
                    eyebrow="Selected work"
                    title="Projects built to solve real problems."
                    text="A collection of full-stack applications, backend systems and scalable software solutions built using modern technologies."
                />

                {/* Project Count */}
                <div className="
                    mt-8 mb-5
                    flex items-center justify-between
                    border-b border-white/[0.07]
                    pb-3
                ">
                    <div className="flex items-center gap-2">
                        <Layers3
                            size={14}
                            className="text-violet-400"
                        />

                        <span className="
                            text-[11px] font-semibold
                            tracking-wide text-zinc-300
                        ">
                            PROJECT PORTFOLIO
                        </span>
                    </div>

                    <span className="
                        text-[10px] font-medium
                        text-zinc-500
                    ">
                        {String(projects.length).padStart(2, '0')} PROJECTS
                    </span>
                </div>

                {/* Projects Grid */}
                <div className="grid gap-4 md:grid-cols-2">

                    {projects.map((p, index) => (
                        <article
                            key={p.id}
                            className={`
                                group relative isolate
                                overflow-hidden rounded-2xl
                                border border-white/[0.08]
                                bg-[#0c0c10]
                                transition-all duration-500
                                hover:-translate-y-1
                                hover:border-violet-400/30
                                hover:shadow-[0_15px_45px_-20px_rgba(139,92,246,0.25)]
                                ${p.featured ? 'md:col-span-2' : ''}
                            `}
                        >
                            {/* Top Gradient Border */}
                            <div className="
                                absolute inset-x-0 top-0
                                h-px opacity-0
                                bg-gradient-to-r
                                from-transparent via-violet-400
                                to-transparent
                                transition-opacity duration-500
                                group-hover:opacity-100
                            " />

                            <div className={`
                                grid h-full
                                ${p.featured
                                    ? 'lg:grid-cols-[0.85fr_1.15fr]'
                                    : 'grid-cols-1'
                                }
                            `}>

                                {/* Project Preview */}
                                <div className={`
                                    relative min-h-[190px]
                                    overflow-hidden
                                    border-b border-white/[0.06]
                                    ${p.featured
                                        ? 'lg:min-h-[280px] lg:border-b-0 lg:border-r'
                                        : 'min-h-[175px]'
                                    }
                                    border-white/[0.06]
                                    bg-gradient-to-br
                                    from-[#171323]
                                    via-[#100e16]
                                    to-[#09090b]
                                `}>

                                    {/* Grid Pattern */}
                                    <div className="
                                        absolute inset-0 opacity-[0.16]
                                        [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
                                        [background-size:28px_28px]
                                    " />

                                    {/* Glow */}
                                    <div className="
                                        absolute -right-10 -top-16
                                        h-48 w-48 rounded-full
                                        bg-violet-500/[0.16]
                                        blur-[65px]
                                        transition-all duration-700
                                        group-hover:scale-150
                                        group-hover:bg-fuchsia-500/[0.15]
                                    " />

                                    <div className="
                                        absolute -bottom-16 -left-10
                                        h-40 w-40 rounded-full
                                        bg-fuchsia-500/[0.08]
                                        blur-[65px]
                                    " />

                                    {/* Preview Content */}
                                    <div className="
                                        relative z-10 flex h-full
                                        flex-col justify-between p-5
                                    ">

                                        <div className="
                                            flex items-center justify-between
                                        ">

                                            <span className="
                                                inline-flex items-center gap-1.5
                                                rounded-full
                                                border border-white/10
                                                bg-black/30
                                                px-2.5 py-1
                                                text-[9px] font-semibold
                                                tracking-wide text-zinc-300
                                            ">
                                                <span className="
                                                    h-1.5 w-1.5 rounded-full
                                                    bg-violet-400
                                                " />
                                                {p.label}
                                            </span>

                                            <span className="
                                                text-[10px] font-mono
                                                text-zinc-600
                                            ">
                                                {String(index + 1).padStart(2, '0')}
                                                <span className="text-violet-400">
                                                    /{String(projects.length).padStart(2, '0')}
                                                </span>
                                            </span>

                                        </div>

                                        {/* Central Visual */}
                                        <div className="
                                            flex flex-1 flex-col
                                            items-center justify-center
                                            py-5
                                        ">

                                            <div className="
                                                relative flex h-16 w-16
                                                items-center justify-center
                                                rounded-2xl
                                                border border-violet-400/20
                                                bg-violet-500/[0.08]
                                                shadow-[0_0_35px_rgba(139,92,246,0.12)]
                                                transition-all duration-500
                                                group-hover:rotate-3
                                                group-hover:scale-110
                                            ">
                                                <Code2
                                                    size={29}
                                                    strokeWidth={1.4}
                                                    className="text-violet-300"
                                                />

                                                <span className="
                                                    absolute -right-2 -top-2
                                                    h-3 w-3 rounded-full
                                                    border-2 border-[#100e16]
                                                    bg-fuchsia-400
                                                " />
                                            </div>

                                            <p className="
                                                mt-4 max-w-full
                                                text-center text-xl
                                                font-black tracking-tight
                                                text-white
                                            ">
                                                {p.title}
                                            </p>

                                            <p className="
                                                mt-1 max-w-[280px]
                                                text-center text-[10px]
                                                leading-5 text-zinc-500
                                            ">
                                                {p.architecture}
                                            </p>

                                        </div>

                                        {/* Bottom Preview */}
                                        <div className="
                                            flex items-center justify-between
                                            border-t border-white/[0.07]
                                            pt-3
                                        ">

                                            <div className="
                                                flex items-center gap-1.5
                                                text-[9px] text-zinc-500
                                            ">
                                                <Terminal size={12} />
                                                SOFTWARE DEVELOPMENT
                                            </div>

                                            <Sparkles
                                                size={13}
                                                className="
                                                    text-violet-400/60
                                                    transition-transform
                                                    duration-500
                                                    group-hover:rotate-45
                                                "
                                            />

                                        </div>

                                    </div>
                                </div>

                                {/* Project Information */}
                                <div className="
                                    flex flex-col justify-between
                                    p-5 sm:p-6
                                ">

                                    <div>

                                        {/* Title */}
                                        <div className="
                                            flex items-start
                                            justify-between gap-3
                                        ">

                                            <div>
                                                <h3 className="
                                                    text-lg font-bold
                                                    tracking-tight text-white
                                                    transition-colors
                                                    group-hover:text-violet-200
                                                ">
                                                    {p.title}
                                                </h3>

                                                <p className="
                                                    mt-2 text-xs
                                                    leading-6 text-zinc-400
                                                ">
                                                    {p.description}
                                                </p>
                                            </div>

                                            {p.featured && (
                                                <span className="
                                                    shrink-0 rounded-full
                                                    border border-violet-400/20
                                                    bg-violet-400/10
                                                    px-2 py-1
                                                    text-[8px] font-bold
                                                    tracking-wider
                                                    text-violet-300
                                                ">
                                                    FEATURED
                                                </span>
                                            )}

                                        </div>

                                        {/* Tech Stack */}
                                        <div className="mt-5">

                                            <p className="
                                                mb-2 text-[9px]
                                                font-bold uppercase
                                                tracking-[.15em]
                                                text-zinc-600
                                            ">
                                                Technologies
                                            </p>

                                            <div className="
                                                flex flex-wrap gap-1.5
                                            ">
                                                {p.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="
                                                            rounded-md
                                                            border border-white/[0.06]
                                                            bg-white/[0.035]
                                                            px-2 py-1
                                                            text-[9px]
                                                            font-medium
                                                            text-zinc-400
                                                            transition-all duration-300
                                                            hover:border-violet-400/30
                                                            hover:text-violet-300
                                                        "
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                        </div>

                                    </div>

                                    {/* Actions */}
                                    <div className="
                                        mt-6 flex flex-wrap
                                        items-center gap-2
                                        border-t border-white/[0.07]
                                        pt-4
                                    ">

                                        <button
                                            onClick={() => setSelected(p)}
                                            className="
                                                inline-flex items-center
                                                gap-2 rounded-lg
                                                bg-white px-3.5 py-2
                                                text-[10px] font-bold
                                                text-black
                                                transition-all duration-300
                                                hover:bg-violet-200
                                                hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]
                                            "
                                        >
                                            Explore project
                                            <ArrowUpRight size={13} />
                                        </button>

                                        {p.github && (
                                            <a
                                                href={p.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`View ${p.title} on GitHub`}
                                                className="
                                                    inline-flex items-center
                                                    gap-2 rounded-lg
                                                    border border-white/10
                                                    px-3.5 py-2
                                                    text-[10px] font-semibold
                                                    text-zinc-300
                                                    transition-all duration-300
                                                    hover:border-violet-400/30
                                                    hover:bg-violet-400/[0.06]
                                                    hover:text-white
                                                "
                                            >
                                                <Github size={13} />
                                                GitHub
                                            </a>
                                        )}

                                        <ChevronRight
                                            size={15}
                                            className="
                                                ml-auto text-zinc-700
                                                transition-all duration-300
                                                group-hover:translate-x-1
                                                group-hover:text-violet-400
                                            "
                                        />

                                    </div>

                                </div>

                            </div>
                        </article>
                    ))}

                </div>

                {/* Bottom Note */}
                <div className="
                    mt-8 flex items-center
                    justify-center gap-2
                    text-center text-[10px]
                    text-zinc-600
                ">
                    <Sparkles size={12} className="text-violet-400" />
                    Always learning. Always building.
                </div>

            </div>

            {/* ====================================== */}
            {/* PROJECT DETAILS MODAL */}
            {/* ====================================== */}

            {selected && (
                <div
                    className="
                        fixed inset-0 z-[100]
                        grid place-items-center
                        bg-black/80 p-4
                        backdrop-blur-md
                    "
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) {
                            setSelected(null);
                        }
                    }}
                >

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-modal-title"
                        className="
                            relative max-h-[88vh]
                            w-full max-w-2xl
                            overflow-y-auto
                            rounded-2xl
                            border border-violet-400/20
                            bg-[#0d0c12]
                            shadow-[0_20px_100px_rgba(0,0,0,0.6)]
                        "
                    >

                        {/* Modal Background */}
                        <div className="
                            pointer-events-none absolute
                            -right-20 -top-20
                            h-60 w-60 rounded-full
                            bg-violet-600/10 blur-[80px]
                        " />

                        <div className="
                            relative z-10 p-5 sm:p-7
                        ">

                            {/* Modal Header */}
                            <div className="
                                flex items-start
                                justify-between gap-4
                            ">

                                <div>

                                    <span className="
                                        text-[9px] font-bold
                                        uppercase tracking-[.2em]
                                        text-violet-400
                                    ">
                                        {selected.label}
                                    </span>

                                    <h3
                                        id="project-modal-title"
                                        className="
                                            mt-2 text-2xl
                                            font-black tracking-tight
                                            text-white
                                        "
                                    >
                                        {selected.title}
                                    </h3>

                                </div>

                                <button
                                    onClick={() => setSelected(null)}
                                    aria-label="Close project details"
                                    className="
                                        rounded-lg
                                        border border-white/10
                                        p-2 text-zinc-400
                                        transition-colors
                                        hover:border-red-400/30
                                        hover:bg-red-400/10
                                        hover:text-red-300
                                    "
                                >
                                    <X size={17} />
                                </button>

                            </div>

                            {/* Description */}
                            <div className="mt-6">

                                <p className="
                                    text-[12px] leading-7
                                    text-zinc-400
                                ">
                                    {selected.description}
                                </p>

                            </div>

                            {/* Architecture */}
                            <div className="
                                mt-5 rounded-xl
                                border border-white/[0.07]
                                bg-white/[0.025] p-4
                            ">

                                <div className="
                                    flex items-center gap-2
                                ">
                                    <Layers3
                                        size={14}
                                        className="text-violet-400"
                                    />

                                    <p className="
                                        text-[10px] font-bold
                                        uppercase tracking-widest
                                        text-zinc-400
                                    ">
                                        System Architecture
                                    </p>
                                </div>

                                <p className="
                                    mt-3 text-[11px]
                                    leading-6 text-zinc-300
                                ">
                                    {selected.architecture}
                                </p>

                            </div>

                            {/* Features */}
                            <div className="mt-6">

                                <h4 className="
                                    text-xs font-bold text-white
                                ">
                                    Key Features
                                </h4>

                                <div className="
                                    mt-3 grid gap-2 sm:grid-cols-2
                                ">

                                    {selected.features?.map((feature, i) => (
                                        <div
                                            key={i}
                                            className="
                                                flex items-start gap-2
                                                rounded-lg
                                                border border-white/[0.06]
                                                bg-white/[0.02]
                                                p-3
                                            "
                                        >
                                            <span className="
                                                mt-0.5 text-violet-400
                                            ">
                                                ✓
                                            </span>

                                            <span className="
                                                text-[10px] leading-5
                                                text-zinc-400
                                            ">
                                                {feature}
                                            </span>
                                        </div>
                                    ))}

                                </div>

                            </div>

                            {/* Technologies */}
                            <div className="mt-6">

                                <h4 className="
                                    mb-3 text-xs font-bold text-white
                                ">
                                    Tech Stack
                                </h4>

                                <div className="
                                    flex flex-wrap gap-2
                                ">
                                    {selected.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="
                                                rounded-lg
                                                border border-violet-400/15
                                                bg-violet-400/[0.07]
                                                px-3 py-1.5
                                                text-[10px]
                                                text-violet-200
                                            "
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                            </div>

                            {/* Modal Actions */}
                            <div className="
                                mt-7 flex flex-wrap gap-2
                                border-t border-white/[0.07]
                                pt-5
                            ">

                                {selected.github && (
                                    <a
                                        href={selected.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                                            inline-flex items-center
                                            gap-2 rounded-lg
                                            bg-white px-4 py-2.5
                                            text-[10px] font-bold
                                            text-black transition
                                            hover:bg-violet-200
                                        "
                                    >
                                        <Github size={14} />
                                        View Source Code
                                        <ArrowUpRight size={12} />
                                    </a>
                                )}

                                {selected.liveDemo && (
                                    <a
                                        href={selected.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                                            inline-flex items-center
                                            gap-2 rounded-lg
                                            border border-white/10
                                            px-4 py-2.5
                                            text-[10px] font-semibold
                                            text-zinc-200 transition
                                            hover:border-violet-400/30
                                            hover:bg-violet-400/[0.06]
                                        "
                                    >
                                        <ExternalLink size={13} />
                                        Live Demo
                                    </a>
                                )}

                            </div>

                        </div>

                    </div>

                </div>
            )}

        </section>
    );
}
