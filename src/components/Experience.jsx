
import SectionHeading from './SectionHeading';

import {
    CheckCircle2,
    GraduationCap,
    Code2,
    ArrowUpRight,
    Sparkles
} from 'lucide-react';

const journey = [
    {
        id: 1,
        period: '2026',
        label: 'Education',
        title: 'MCA Graduate',
        description:
            'Completed my Master of Computer Applications and developed a strong foundation in software development, programming and application design.',
        highlights: [
            'Master of Computer Applications',
            'Java and database fundamentals',
            'Software development concepts'
        ],
        icon: GraduationCap,
        color: 'violet'
    },
    {
        id: 2,
        period: 'Present',
        label: 'Current Focus',
        title: 'Full Stack Java Development',
        description:
            'Focused on building practical applications and strengthening backend engineering skills using Spring Boot, React, MySQL and modern development tools.',
        highlights: [
            'Spring Boot and REST APIs',
            'Spring Security and JPA',
            'React and responsive interfaces',
            'Microservices, Kafka and Docker'
        ],
        icon: Code2,
        color: 'emerald'
    }
];

export default function Experience() {
    return (
        <section
            id="experience"
            className="
                relative overflow-hidden
                border-y border-white/[0.05]
                bg-white/[0.015]
                px-5 py-16 sm:py-20
            "
        >

            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-violet-600/[0.06] blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-fuchsia-600/[0.04] blur-[110px]" />

            <div className="relative mx-auto max-w-[820px]">

                {/* Section Heading */}
                <SectionHeading
                    eyebrow="My Journey"
                    title="Learning, building and growing."
                    text="My journey reflects a continuous progression from academic foundations to hands-on full-stack development, with a focus on building practical and scalable applications."
                />

                {/* Timeline */}
                <div className="relative mt-10 ml-3 space-y-8 border-l border-white/10 pl-7 sm:ml-5 sm:pl-10">

                    {journey.map((item, index) => {
                        const Icon = item.icon;
                        const isCurrent = item.id === 2;

                        return (
                            <article
                                key={item.id}
                                className="reveal group relative"
                            >

                                {/* Timeline marker */}
                                <div
                                    className={`
                                        absolute -left-[2.25rem] top-0
                                        grid h-8 w-8 place-items-center
                                        rounded-full border bg-zinc-950
                                        transition-all duration-300
                                        group-hover:scale-110
                                        sm:-left-[3rem]
                                        ${isCurrent
                                            ? 'border-emerald-400/30 text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.12)]'
                                            : 'border-violet-400/30 text-violet-300 shadow-[0_0_18px_rgba(139,92,246,0.12)]'
                                        }
                                    `}
                                >
                                    <Icon size={15} />
                                </div>

                                {/* Timeline card */}
                                <div
                                    className="
                                        rounded-2xl border border-white/[0.06]
                                        bg-white/[0.02] p-5
                                        transition-all duration-300
                                        hover:-translate-y-1
                                        hover:border-violet-400/20
                                        hover:bg-white/[0.035]
                                        hover:shadow-[0_12px_40px_rgba(0,0,0,0.18)]
                                        sm:p-6
                                    "
                                >

                                    {/* Top row */}
                                    <div className="flex flex-wrap items-center justify-between gap-3">

                                        <span
                                            className={`
                                                inline-flex items-center gap-1.5
                                                rounded-full border px-2.5 py-1
                                                text-[9px] font-bold uppercase
                                                tracking-wider
                                                ${isCurrent
                                                    ? 'border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300'
                                                    : 'border-violet-400/20 bg-violet-400/[0.07] text-violet-300'
                                                }
                                            `}
                                        >
                                            <Sparkles size={10} />
                                            {item.label}
                                        </span>

                                        <span className="text-[10px] font-semibold tracking-wider text-zinc-500">
                                            {item.period}
                                        </span>

                                    </div>

                                    {/* Title */}
                                    <h3 className="mt-4 text-base font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-violet-200 sm:text-lg">
                                        {item.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-2 max-w-2xl text-[11px] leading-6 text-zinc-400 sm:text-xs">
                                        {item.description}
                                    </p>

                                    {/* Highlights */}
                                    <div className="mt-5 flex flex-wrap gap-2">

                                        {item.highlights.map((highlight) => (
                                            <span
                                                key={highlight}
                                                className="
                                                    inline-flex items-center gap-1.5
                                                    rounded-lg border border-white/[0.06]
                                                    bg-black/20 px-2.5 py-1.5
                                                    text-[9px] text-zinc-400
                                                    transition-colors duration-300
                                                    hover:border-violet-400/20
                                                    hover:text-violet-200
                                                "
                                            >
                                                <CheckCircle2
                                                    size={10}
                                                    className={isCurrent
                                                        ? 'text-emerald-400'
                                                        : 'text-violet-400'
                                                    }
                                                />
                                                {highlight}
                                            </span>
                                        ))}

                                    </div>

                                    {/* Current status */}
                                    {isCurrent && (
                                        <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">

                                            <span className="relative flex h-2 w-2">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                            </span>

                                            <span className="text-[10px] font-medium text-emerald-300">
                                                Actively learning and building
                                            </span>

                                            <ArrowUpRight
                                                size={12}
                                                className="ml-auto text-zinc-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"
                                            />

                                        </div>
                                    )}

                                </div>

                            </article>
                        );
                    })}

                </div>

                {/* Closing note */}
                <div className="mt-9 flex items-start gap-3 rounded-xl border border-violet-400/10 bg-violet-500/[0.035] p-4">

                    <Sparkles
                        size={15}
                        className="mt-0.5 shrink-0 text-violet-300"
                    />

                    <p className="text-[10px] leading-5 text-zinc-400 sm:text-[11px]">
                        My goal is to keep learning through real-world projects,
                        write maintainable code and grow into a developer who
                        builds reliable software solutions.
                    </p>

                </div>

            </div>
        </section>
    );
}
