
import SectionHeading from './SectionHeading';

import {
    Target,
    Braces,
    BookOpen,
    Sparkles
} from 'lucide-react';

const principles = [
    {
        number: '01',
        title: 'Build With Purpose',
        description:
            'Understand the problem first, then develop practical solutions that are useful, reliable and easy to maintain.',
        icon: Target
    },
    {
        number: '02',
        title: 'Write Clean Code',
        description:
            'Focus on readable code, reusable components, proper structure and maintainable application architecture.',
        icon: Braces
    },
    {
        number: '03',
        title: 'Keep Learning',
        description:
            'Improve through hands-on development, problem-solving, feedback and continuous exploration of new technologies.',
        icon: BookOpen
    }
];

export default function About() {
    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="
                relative isolate overflow-hidden
                border-y border-white/[0.05]
                px-5 py-16
                sm:px-7 sm:py-20
                lg:px-8 lg:py-24
            "
        >

            {/* Background glow */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute -left-40 top-10
                    -z-10 h-72 w-72 rounded-full
                    bg-violet-600/[0.07] blur-[110px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute -right-40 bottom-0
                    -z-10 h-72 w-72 rounded-full
                    bg-blue-600/[0.05] blur-[110px]
                "
            />

            <div className="mx-auto max-w-[1000px]">

                {/* Introduction */}
                <div className="max-w-3xl">
                    <SectionHeading
                        eyebrow="About Me"
                        title="A developer focused on building meaningful solutions."
                        text="I enjoy turning ideas into practical software applications. My approach combines problem-solving, structured development and continuous learning. I believe good software is built through understanding requirements, writing maintainable code and improving with every project."
                    />
                </div>

                {/* Development approach */}
                <div className="mt-14 sm:mt-16">

                    <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

                        <div>
                            <p className="
                                text-[10px] font-semibold
                                uppercase tracking-[0.22em]
                                text-violet-300
                            ">
                                My Approach
                            </p>

                            <h3 className="
                                mt-2 text-2xl font-bold
                                tracking-tight text-white
                                sm:text-3xl
                            ">
                                How I Approach Development
                                <span className="text-violet-400">.</span>
                            </h3>
                        </div>

                        <div className="
                            flex items-center gap-2
                            text-xs text-zinc-500
                        ">
                            <Sparkles size={15} className="text-violet-300" />
                            Beyond Writing Code
                        </div>

                    </div>

                    {/* Principles */}
                    <div className="grid gap-4 md:grid-cols-3">

                        {principles.map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.number}
                                    className="
                                        group relative overflow-hidden
                                        rounded-2xl border
                                        border-white/[0.07]
                                        bg-white/[0.025] p-6
                                        transition-all duration-300
                                        hover:-translate-y-1
                                        hover:border-violet-400/25
                                        hover:bg-white/[0.04]
                                        hover:shadow-[0_15px_40px_rgba(91,33,182,0.10)]
                                    "
                                >

                                    {/* Card top accent */}
                                    <div className="
                                        absolute left-0 top-0 h-px w-0
                                        bg-gradient-to-r
                                        from-violet-400 to-blue-400
                                        transition-all duration-500
                                        group-hover:w-full
                                    " />

                                    {/* Icon and number */}
                                    <div className="flex items-center justify-between">

                                        <div className="
                                            grid h-11 w-11 place-items-center
                                            rounded-xl border
                                            border-violet-400/15
                                            bg-violet-400/[0.07]
                                            text-violet-300
                                            transition-all duration-300
                                            group-hover:scale-110
                                            group-hover:bg-violet-400/[0.13]
                                        ">
                                            <Icon size={20} />
                                        </div>

                                        <span className="
                                            text-3xl font-bold
                                            tracking-tighter
                                            text-white/[0.08]
                                        ">
                                            {item.number}
                                        </span>

                                    </div>

                                    {/* Content */}
                                    <h4 className="
                                        mt-7 text-base font-semibold
                                        text-white transition-colors
                                        duration-300
                                        group-hover:text-violet-200
                                    ">
                                        {item.title}
                                    </h4>

                                    <p className="
                                        mt-3 text-xs leading-6
                                        text-zinc-500
                                    ">
                                        {item.description}
                                    </p>

                                    {/* Bottom accent */}
                                    <div className="
                                        mt-6 h-px w-10
                                        bg-gradient-to-r
                                        from-violet-400/60
                                        to-transparent
                                        transition-all duration-300
                                        group-hover:w-20
                                    " />

                                </article>
                            );
                        })}

                    </div>
                </div>

            </div>
        </section>
    );
}
