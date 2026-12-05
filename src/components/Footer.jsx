
import {
    ArrowUp,
    Github,
    Linkedin,
    Sparkles
} from 'lucide-react';

import { portfolio } from '../data/portfolio';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            label: 'GitHub',
            href: portfolio.github,
            icon: Github
        },
        {
            label: 'LinkedIn',
            href: portfolio.linkedin,
            icon: Linkedin
        }
    ];

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="relative overflow-hidden border-t border-white/[0.06] px-5 py-7">

            {/* Subtle top gradient */}
            <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

            <div className="mx-auto flex max-w-[1000px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                {/* Brand */}
                <div className="flex flex-col gap-1">

                    <a
                        href="#home"
                        aria-label="Back to homepage"
                        className="group inline-flex w-fit items-center gap-2"
                    >
                        <span className="text-lg font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-violet-300">
                            KPM<span className="text-violet-400">.</span>
                        </span>

                        <Sparkles
                            size={12}
                            className="text-violet-400/70 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                        />
                    </a>

                    <p className="text-[10px] leading-relaxed text-zinc-500">
                        © {currentYear} {portfolio.name}. All rights reserved.
                    </p>

                    <p className="text-[10px] text-zinc-600">
                        Designed & built with passion.
                    </p>

                </div>

                {/* Social links + Back to top */}
                <div className="flex items-center justify-between gap-5 sm:justify-end">

                    <div className="flex items-center gap-2">

                        {socialLinks.map(({ label, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="
                                    group grid h-9 w-9 place-items-center
                                    rounded-xl border border-white/[0.07]
                                    bg-white/[0.02] text-zinc-500
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:border-violet-400/30
                                    hover:bg-violet-500/10
                                    hover:text-violet-300
                                    hover:shadow-[0_0_20px_rgba(139,92,246,0.12)]
                                "
                            >
                                <Icon
                                    size={15}
                                    className="transition-transform duration-300 group-hover:scale-110"
                                />
                            </a>
                        ))}

                    </div>

                    {/* Divider */}
                    <div className="h-7 w-px bg-white/10" />

                    {/* Back to top */}
                    <button
                        type="button"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                        title="Back to top"
                        className="
                            group relative grid h-9 w-9 place-items-center
                            overflow-hidden rounded-xl
                            border border-violet-400/20
                            bg-violet-500/10
                            text-violet-300
                            transition-all duration-300
                            hover:-translate-y-1
                            hover:border-violet-400/50
                            hover:bg-violet-500/20
                            hover:shadow-[0_0_22px_rgba(139,92,246,0.2)]
                        "
                    >
                        <ArrowUp
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-y-1"
                        />
                    </button>

                </div>

            </div>

            {/* Bottom ambient glow */}
            <div className="pointer-events-none absolute -bottom-16 left-1/2 h-24 w-72 -translate-x-1/2 rounded-full bg-violet-600/[0.06] blur-3xl" />

        </footer>
    );
}
