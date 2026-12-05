
import { useEffect, useState } from 'react';
import {
    Menu,
    X,
    ArrowUpRight,
    Code2,
    Sparkles
} from 'lucide-react';

import { navItems, portfolio } from '../data/portfolio';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('home');
    const [scrolled, setScrolled] = useState(false);

    // Scroll detection and active section tracking
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            let current = 'home';

            navItems.forEach(([id]) => {
                const section = document.getElementById(id);

                if (section && window.scrollY >= section.offsetTop - 180) {
                    current = id;
                }
            });

            setActive(current);
        };

        window.addEventListener('scroll', handleScroll, {
            passive: true
        });

        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu with Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const go = (id) => {
        setOpen(false);
        setActive(id);

        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50">

            <div className="mx-auto max-w-6xl px-3.5 sm:px-5">

                {/* Floating Navbar */}
                <div className={`
                    relative mt-3 overflow-hidden
                    rounded-2xl border
                    backdrop-blur-2xl
                    transition-all duration-500
                    ${scrolled
                        ? 'border-violet-400/20 bg-[#09090b]/90 shadow-[0_12px_45px_rgba(0,0,0,0.4)]'
                        : 'border-white/[0.09] bg-zinc-950/65 shadow-2xl shadow-black/20'
                    }
                `}>

                    {/* Top Gradient Line */}
                    <div className="
                        absolute inset-x-0 top-0 h-px
                        bg-gradient-to-r
                        from-transparent via-violet-400/50
                        to-transparent
                    " />

                    <div className="px-4 py-3 sm:px-5">

                        <div className="
                            flex items-center justify-between
                        ">

                            {/* BRAND */}
                            <button
                                onClick={() => go('home')}
                                aria-label="KPM - Go to homepage"
                                className="group flex items-center gap-3"
                            >

                                {/* KPM Logo */}
                                <span className="
                                    relative grid h-10 w-10
                                    shrink-0 place-items-center
                                    overflow-hidden rounded-xl
                                    border border-violet-400/30
                                    bg-gradient-to-br
                                    from-violet-500 via-purple-600
                                    to-indigo-700
                                    text-[12px] font-black
                                    tracking-tight text-white
                                    shadow-lg shadow-violet-500/20
                                    transition-all duration-500
                                    group-hover:scale-105
                                    group-hover:shadow-violet-500/40
                                ">

                                    KPM

                                    <span className="
                                        absolute inset-0
                                        -translate-x-full
                                        bg-gradient-to-r
                                        from-transparent
                                        via-white/25
                                        to-transparent
                                        transition-transform duration-700
                                        group-hover:translate-x-full
                                    " />

                                </span>

                                {/* Name */}
                                <span className="
                                    flex flex-col items-start
                                ">

                                    <span className="
                                        text-[12px] font-extrabold
                                        tracking-[0.12em]
                                        text-white sm:text-[13px]
                                    ">
                                        KANHU PRASAD
                                        <span className="text-violet-400">.</span>
                                    </span>

                                    <span className="
                                        mt-0.5 text-[8px]
                                        font-semibold tracking-[0.19em]
                                        text-zinc-500
                                    ">
                                        FULL STACK JAVA DEVELOPER
                                    </span>

                                </span>

                            </button>

                            {/* DESKTOP NAVIGATION */}
                            <nav className="
                                hidden items-center gap-1 md:flex
                            ">

                                {navItems.map(([id, label]) => (
                                    <button
                                        key={id}
                                        onClick={() => go(id)}
                                        aria-current={active === id ? 'page' : undefined}
                                        className={`
                                            group relative rounded-lg
                                            px-3 py-2
                                            text-[11px] font-medium
                                            transition-all duration-300
                                            ${active === id
                                                ? 'bg-violet-400/[0.09] text-violet-300'
                                                : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                                            }
                                        `}
                                    >

                                        {label}

                                        {/* Active Indicator */}
                                        <span className={`
                                            absolute bottom-0.5 left-1/2
                                            h-[2px] -translate-x-1/2
                                            rounded-full
                                            bg-gradient-to-r
                                            from-violet-400 to-fuchsia-400
                                            transition-all duration-300
                                            ${active === id
                                                ? 'w-4'
                                                : 'w-0 group-hover:w-4'
                                            }
                                        `} />

                                    </button>
                                ))}

                            </nav>

                            {/* DESKTOP CONTACT */}
                            <div className="hidden md:block">

                                <a
                                    href={`mailto:${portfolio.email}`}
                                    className="
                                        group relative inline-flex
                                        items-center gap-2
                                        overflow-hidden rounded-xl
                                        border border-white/10
                                        bg-white px-4 py-2.5
                                        text-[11px] font-bold
                                        text-zinc-950
                                        transition-all duration-300
                                        hover:-translate-y-0.5
                                        hover:border-violet-300
                                        hover:bg-violet-100
                                        hover:shadow-lg
                                        hover:shadow-violet-500/20
                                    "
                                >

                                    Let's Talk

                                    <ArrowUpRight
                                        size={14}
                                        className="
                                            transition-transform duration-300
                                            group-hover:translate-x-0.5
                                            group-hover:-translate-y-0.5
                                        "
                                    />

                                </a>

                            </div>

                            {/* MOBILE TOGGLE */}
                            <button
                                onClick={() => setOpen(!open)}
                                aria-label={open ? 'Close navigation' : 'Open navigation'}
                                aria-expanded={open}
                                aria-controls="mobile-navigation"
                                className="
                                    relative grid h-10 w-10
                                    place-items-center rounded-xl
                                    border border-white/10
                                    bg-white/[0.04]
                                    text-zinc-300
                                    transition-all duration-300
                                    hover:border-violet-400/30
                                    hover:bg-violet-400/10
                                    hover:text-white
                                    md:hidden
                                "
                            >

                                <span className={`
                                    transition-all duration-300
                                    ${open ? 'rotate-90 scale-90' : ''}
                                `}>
                                    {open
                                        ? <X size={19} />
                                        : <Menu size={19} />
                                    }
                                </span>

                            </button>

                        </div>

                        {/* MOBILE MENU */}
                        <div
                            id="mobile-navigation"
                            aria-hidden={!open}
                            className={`
                                grid transition-all duration-300
                                md:hidden
                                ${open
                                    ? 'mt-4 grid-rows-[1fr] opacity-100'
                                    : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'
                                }
                            `}
                        >

                            <nav className="
                                overflow-hidden border-t
                                border-white/[0.08] pt-3
                            ">

                                <div className="grid gap-1">

                                    {navItems.map(([id, label], index) => (
                                        <button
                                            key={id}
                                            tabIndex={open ? 0 : -1}
                                            onClick={() => go(id)}
                                            className={`
                                                flex items-center
                                                justify-between
                                                rounded-xl px-3.5 py-3
                                                text-left text-[12px]
                                                font-medium
                                                transition-all duration-300
                                                ${active === id
                                                    ? 'bg-violet-500/10 text-violet-300'
                                                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                                                }
                                            `}
                                            style={{
                                                transitionDelay: open
                                                    ? `${index * 35}ms`
                                                    : '0ms'
                                            }}
                                        >

                                            <span>{label}</span>

                                            <ArrowUpRight
                                                size={13}
                                                className={`
                                                    transition-transform
                                                    duration-300
                                                    ${active === id
                                                        ? 'text-violet-400'
                                                        : 'text-zinc-600'
                                                    }
                                                `}
                                            />

                                        </button>
                                    ))}

                                </div>

                                {/* Mobile Contact */}
                                <a
                                    href={`mailto:${portfolio.email}`}
                                    onClick={() => setOpen(false)}
                                    tabIndex={open ? 0 : -1}
                                    className="
                                        mt-3 flex items-center
                                        justify-center gap-2
                                        rounded-xl bg-white
                                        px-4 py-3
                                        text-[11px] font-bold
                                        text-zinc-950
                                        transition-all duration-300
                                        hover:bg-violet-100
                                    "
                                >

                                    <Sparkles size={13} />

                                    Let's Talk

                                    <ArrowUpRight size={14} />

                                </a>

                                {/* Mobile Footer */}
                                <div className="
                                    mt-4 flex items-center
                                    justify-center gap-2
                                    border-t border-white/[0.06]
                                    pt-3
                                ">

                                    <Code2
                                        size={12}
                                        className="text-violet-400"
                                    />

                                    <span className="
                                        text-[9px] tracking-wider
                                        text-zinc-600
                                    ">
                                        DESIGNED & DEVELOPED BY KPM
                                    </span>

                                </div>

                            </nav>

                        </div>

                    </div>

                </div>

            </div>

        </header>
    );
}
