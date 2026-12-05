
import { useEffect, useState } from 'react';
import {
    ArrowDown,
    ArrowUpRight,
    Code2,
    Database,
    Server,
    Sparkles,
    Github,
    Linkedin,
    Mail,
    Terminal,
    Layers3
} from 'lucide-react';

import { portfolio } from '../data/portfolio';

export default function Hero() {
    const [typedText, setTypedText] = useState('');
    const [roleIndex, setRoleIndex] = useState(0);

    const roles = [
        'Full Stack Java Developer',
        'Backend Developer',
        'React.js Developer'
    ];

    // Smooth role text animation
    useEffect(() => {
        let index = 0;
        let deleting = false;
        let timeout;

        const animate = () => {
            const currentRole = roles[roleIndex];

            if (!deleting) {
                index++;
                setTypedText(currentRole.substring(0, index));

                if (index === currentRole.length) {
                    deleting = true;
                    timeout = setTimeout(animate, 1800);
                    return;
                }
            } else {
                index--;
                setTypedText(currentRole.substring(0, index));

                if (index === 0) {
                    setRoleIndex((prev) => (prev + 1) % roles.length);
                    return;
                }
            }

            timeout = setTimeout(animate, deleting ? 35 : 75);
        };

        timeout = setTimeout(animate, 400);

        return () => clearTimeout(timeout);
    }, [roleIndex]);

    const go = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    return (
        <section
            id="home"
            className="
                relative flex min-h-screen
                items-center overflow-hidden
                px-5 pb-20 pt-28 sm:pt-32
            "
        >

            {/* BACKGROUND ATMOSPHERE */}
            <div className="
                pointer-events-none absolute inset-0 overflow-hidden
            ">

                <div className="
                    absolute left-[10%] top-[15%]
                    h-72 w-72 rounded-full
                    bg-violet-600/[0.10]
                    blur-[120px]
                " />

                <div className="
                    absolute bottom-[10%] right-[5%]
                    h-80 w-80 rounded-full
                    bg-fuchsia-600/[0.08]
                    blur-[130px]
                " />

                <div className="
                    absolute inset-0 opacity-[0.025]
                    [background-image:linear-gradient(rgba(255,255,255,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.3)_1px,transparent_1px)]
                    [background-size:65px_65px]
                " />

            </div>

            {/* MAIN CONTAINER */}
            <div className="
                relative z-10 mx-auto grid w-full
                max-w-6xl items-center gap-14
                lg:grid-cols-[1.1fr_.9fr]
            ">

                {/* LEFT CONTENT */}
                <div className="relative">

                    {/* Availability */}
                    <div className="
                        mb-7 inline-flex items-center gap-2.5
                        rounded-full border border-emerald-400/20
                        bg-emerald-400/[0.06]
                        px-3.5 py-2
                        text-[10px] font-semibold
                        tracking-wide text-emerald-300
                    ">

                        <span className="
                            relative flex h-2 w-2
                        ">
                            <span className="
                                absolute inline-flex h-full w-full
                                animate-ping rounded-full
                                bg-emerald-400 opacity-50
                            " />

                            <span className="
                                relative inline-flex h-2 w-2
                                rounded-full bg-emerald-400
                            " />
                        </span>

                        Available for opportunities

                    </div>

                    {/* Greeting */}
                    <p className="
                        text-sm font-medium
                        tracking-wide text-zinc-400
                    ">
                        Hello, I'm
                    </p>

                    {/* Name */}
                    <h1 className="
                        mt-3 text-[2.8rem]
                        font-black leading-[1.05]
                        tracking-[-.055em]
                        text-white sm:text-6xl
                        xl:text-[4.5rem]
                    ">
                        Kanhu Prasad

                        <br />

                        <span className="
                            bg-gradient-to-r
                            from-violet-300
                            via-fuchsia-300
                            to-indigo-300
                            bg-clip-text text-transparent
                        ">
                            Mahanty.
                        </span>
                    </h1>

                    {/* Animated Role */}
                    <div className="
                        mt-6 flex min-h-8
                        items-center gap-2
                    ">

                        <span className="
                            h-5 w-[3px] rounded-full
                            bg-violet-400
                        " />

                        <h2 className="
                            text-base font-bold
                            text-zinc-200 sm:text-xl
                        ">
                            {typedText}

                            <span className="
                                ml-0.5 animate-pulse
                                text-violet-400
                            ">
                                |
                            </span>
                        </h2>

                    </div>

                    {/* Tagline */}
                    <p className="
                        mt-5 max-w-xl
                        text-sm leading-8
                        text-zinc-400 sm:text-[15px]
                    ">
                        {portfolio.tagline}
                    </p>

                    {/* DEVELOPMENT FOCUS */}
                    <div className="
                        mt-6 flex flex-wrap gap-x-5
                        gap-y-3
                    ">

                        {[
                            { icon: Code2, label: 'Clean Code' },
                            { icon: Server, label: 'Backend Systems' },
                            { icon: Database, label: 'Database Design' }
                        ].map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="
                                    flex items-center gap-2
                                    text-[10px] font-medium
                                    text-zinc-500
                                "
                            >
                                <Icon
                                    size={14}
                                    className="text-violet-400"
                                />
                                {label}
                            </div>
                        ))}

                    </div>

                    {/* CTA BUTTONS */}
                    <div className="
                        mt-8 flex flex-wrap gap-3
                    ">

                        <button
                            onClick={() => go('projects')}
                            className="
                                group inline-flex items-center
                                gap-2 rounded-xl bg-white
                                px-5 py-3
                                text-xs font-bold
                                text-zinc-950
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:bg-violet-200
                                hover:shadow-lg
                                hover:shadow-violet-500/20
                            "
                        >
                            View Projects

                            <ArrowUpRight
                                size={15}
                                className="
                                    transition-transform
                                    group-hover:translate-x-0.5
                                    group-hover:-translate-y-0.5
                                "
                            />
                        </button>

                        <button
                            onClick={() => go('contact')}
                            className="
                                rounded-xl border
                                border-white/15
                                bg-white/[0.025]
                                px-5 py-3
                                text-xs font-bold
                                text-white
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:border-violet-400/40
                                hover:bg-violet-400/10
                            "
                        >
                            Contact Me
                        </button>

                        <a
                            href={portfolio.resume}
                            download
                            className="
                                inline-flex items-center
                                gap-2 rounded-xl
                                border border-violet-400/25
                                bg-violet-500/[0.08]
                                px-5 py-3
                                text-xs font-bold
                                text-violet-200
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:bg-violet-500/20
                            "
                        >
                            Download Resume
                            <ArrowDown size={14} />
                        </a>

                    </div>

                    {/* TECHNOLOGY TAGS */}
                    <div className="
                        mt-8 flex flex-wrap gap-2
                    ">

                        {[
                            'Java',
                            'Spring Boot',
                            'React.js',
                            'Microservices',
                            'MySQL',
                            'Docker'
                        ].map((tech) => (
                            <span
                                key={tech}
                                className="
                                    rounded-full
                                    border border-white/[0.08]
                                    bg-white/[0.035]
                                    px-3 py-1.5
                                    text-[10px] font-medium
                                    text-zinc-400
                                    transition-all duration-300
                                    hover:border-violet-400/40
                                    hover:bg-violet-400/[0.08]
                                    hover:text-violet-300
                                "
                            >
                                {tech}
                            </span>
                        ))}

                    </div>

                </div>

                {/* RIGHT PROFILE CARD */}
                <div className="
                    relative mx-auto w-full
                    max-w-[370px] lg:ml-auto
                ">

                    {/* Ambient Glow */}
                    <div className="
                        absolute -inset-12
                        rounded-full bg-violet-600/20
                        blur-[100px]
                    " />

                    {/* Floating Card */}
                    <div className="
                        profile-float group relative
                    ">

                        {/* Animated Border */}
                        <div className="
                            absolute -inset-[2px]
                            rounded-[28px]
                            bg-gradient-to-br
                            from-violet-500
                            via-fuchsia-500
                            to-cyan-400
                            opacity-70 blur-[2px]
                            transition duration-500
                            group-hover:opacity-100
                        " />

                        {/* Card */}
                        <div className="
                            relative overflow-hidden
                            rounded-[26px]
                            border border-white/10
                            bg-[#090912] p-2.5
                            shadow-2xl shadow-violet-950/40
                        ">

                            {/* Actual Profile Image */}
                            <div className="
                                relative overflow-hidden
                                rounded-[20px]
                                border border-white/[0.08]
                                bg-zinc-900
                            ">

                                <img
                                    src="/images/kanhu-image.png"
                                    alt="Kanhu Prasad Mahanty"
                                    loading="eager"
                                    className="
                                        h-[420px] w-full
                                        object-cover object-center
                                        transition-transform duration-700
                                        group-hover:scale-[1.04]
                                    "
                                />

                                {/* Image Gradient */}
                                <div className="
                                    absolute inset-0
                                    bg-gradient-to-t
                                    from-black via-black/10
                                    to-transparent
                                " />

                                {/* Profile Badge */}
                                <div className="
                                    absolute left-4 top-4
                                    flex items-center gap-2
                                    rounded-full
                                    border border-white/15
                                    bg-black/45
                                    px-3 py-2
                                    backdrop-blur-xl
                                ">
                                    <Sparkles
                                        size={13}
                                        className="text-violet-300"
                                    />

                                    <span className="
                                        text-[10px] font-semibold
                                        text-white
                                    ">
                                        Developer Profile
                                    </span>
                                </div>

                                {/* Profile Details */}
                                <div className="
                                    absolute bottom-0 left-0 w-full p-5
                                ">

                                    <p className="
                                        text-[9px] font-bold
                                        tracking-[.22em]
                                        text-violet-300
                                    ">
                                        FULL STACK DEVELOPER
                                    </p>

                                    <h3 className="
                                        mt-2 text-xl
                                        font-black text-white
                                        sm:text-2xl
                                    ">
                                        Kanhu Prasad Mahanty
                                    </h3>

                                    <p className="
                                        mt-2 text-[11px]
                                        text-zinc-300
                                    ">
                                        Building. Learning. Creating.
                                    </p>

                                    {/* Social Links */}
                                    <div className="
                                        mt-4 flex gap-2.5
                                    ">

                                        <a
                                            href="https://github.com/kanhuprmahanty"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="GitHub profile"
                                            className="
                                                rounded-lg
                                                border border-white/15
                                                bg-white/10 p-2.5
                                                text-white
                                                transition-all duration-300
                                                hover:-translate-y-1
                                                hover:bg-violet-600
                                            "
                                        >
                                            <Github size={16} />
                                        </a>

                                        <a
                                            href="https://linkedin.com/in/kanhu-prasad-mahanty"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="LinkedIn profile"
                                            className="
                                                rounded-lg
                                                border border-white/15
                                                bg-white/10 p-2.5
                                                text-white
                                                transition-all duration-300
                                                hover:-translate-y-1
                                                hover:bg-violet-600
                                            "
                                        >
                                            <Linkedin size={16} />
                                        </a>

                                        <a
                                            href={`mailto:${portfolio.email}`}
                                            aria-label="Send email"
                                            className="
                                                rounded-lg
                                                border border-white/15
                                                bg-white/10 p-2.5
                                                text-white
                                                transition-all duration-300
                                                hover:-translate-y-1
                                                hover:bg-violet-600
                                            "
                                        >
                                            <Mail size={16} />
                                        </a>

                                    </div>

                                </div>

                            </div>

                            {/* Card Footer */}
                            <div className="
                                flex items-center
                                justify-between px-3 py-3
                            ">

                                <div className="
                                    flex items-center gap-2
                                ">
                                    <Code2
                                        size={14}
                                        className="text-violet-300"
                                    />

                                    <span className="
                                        text-[9px] font-semibold
                                        text-zinc-400
                                    ">
                                        Java • React • Spring Boot
                                    </span>
                                </div>

                                <span className="
                                    flex items-center gap-1.5
                                    text-[9px] font-medium
                                    text-emerald-300
                                ">
                                    <span className="
                                        h-1.5 w-1.5 rounded-full
                                        bg-emerald-400
                                    " />
                                    Available
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Floating Tech Decoration */}
                    <div className="
                        absolute -left-7 top-1/3
                        hidden items-center gap-2
                        rounded-xl border border-white/10
                        bg-[#111018]/90 px-3 py-2
                        shadow-xl backdrop-blur-xl
                        sm:flex
                    ">
                        <Code2
                            size={15}
                            className="text-violet-400"
                        />
                        <span className="
                            text-[9px] font-semibold
                            text-zinc-300
                        ">
                            Java Developer
                        </span>
                    </div>

                    <div className="
                        absolute -right-5 bottom-1/4
                        hidden items-center gap-2
                        rounded-xl border border-white/10
                        bg-[#111018]/90 px-3 py-2
                        shadow-xl backdrop-blur-xl
                        sm:flex
                    ">
                        <Layers3
                            size={15}
                            className="text-fuchsia-400"
                        />
                        <span className="
                            text-[9px] font-semibold
                            text-zinc-300
                        ">
                            Full Stack
                        </span>
                    </div>

                </div>

            </div>

            {/* SCROLL INDICATOR */}
            <button
                onClick={() => go('about')}
                aria-label="Scroll to About section"
                className="
                    absolute bottom-5 left-1/2
                    hidden -translate-x-1/2
                    items-center gap-2
                    text-[10px] font-medium
                    tracking-wide text-zinc-500
                    transition hover:text-violet-300
                    md:flex
                "
            >
                Scroll to explore

                <ArrowDown
                    size={14}
                    className="animate-bounce"
                />
            </button>

            {/* ANIMATION */}
            <style>{`
                @keyframes profileFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }

                    50% {
                        transform: translateY(-9px);
                    }
                }

                .profile-float {
                    animation: profileFloat 6s ease-in-out infinite;
                }

                @media (prefers-reduced-motion: reduce) {
                    .profile-float {
                        animation: none;
                    }

                    *, *::before, *::after {
                        scroll-behavior: auto !important;
                        animation-duration: 0.01ms !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>

        </section>
    );
}
