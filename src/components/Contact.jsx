
import { useState } from 'react';

import {
    Check,
    Copy,
    Github,
    Linkedin,
    Mail,
    Send,
    Sparkles,
    ArrowUpRight
} from 'lucide-react';

import SectionHeading from './SectionHeading';
import { portfolio } from '../data/portfolio';

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(portfolio.email);
            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch {
            window.location.href = `mailto:${portfolio.email}`;
        }
    };

    const submit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const name = formData.get('name')?.toString().trim();
        const email = formData.get('email')?.toString().trim();
        const message = formData.get('message')?.toString().trim();

        if (!name || !email || !message) return;

        const subject = encodeURIComponent(
            `Portfolio enquiry from ${name}`
        );

        const body = encodeURIComponent(
            `Hello,\n\n${message}\n\nRegards,\n${name}\nEmail: ${email}`
        );

        window.location.href =
            `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    };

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
        },
        {
            label: 'Email',
            href: `mailto:${portfolio.email}`,
            icon: Mail
        }
    ];

    return (
        <section
            id="contact"
            className="
                relative overflow-hidden
                border-t border-white/[0.05]
                px-5 py-16 sm:py-20
            "
        >

            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-10 h-72 w-72 rounded-full bg-violet-600/[0.07] blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-fuchsia-600/[0.05] blur-[110px]" />

            <div className="relative mx-auto max-w-[820px]">

                {/* Section Heading */}
                <SectionHeading
                    eyebrow="Let's Connect"
                    title="Have a role, project or idea?"
                    text="I'm interested in opportunities where I can contribute as a Full Stack Java Developer and keep growing through real engineering problems."
                />

                {/* Contact Layout */}
                <div className="mt-9 grid gap-4 lg:grid-cols-[0.85fr_1.4fr]">

                    {/* Direct Contact Card */}
                    <div
                        className="
                            glass group relative overflow-hidden
                            rounded-2xl border border-white/[0.07]
                            p-5 transition-all duration-300
                            hover:border-violet-400/20
                            hover:shadow-[0_15px_45px_rgba(0,0,0,0.2)]
                        "
                    >

                        {/* Card glow */}
                        <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-500/[0.10] blur-3xl" />

                        <div className="relative">

                            <div className="flex items-center gap-2 text-violet-300">
                                <Mail size={14} />
                                <p className="text-[10px] font-semibold uppercase tracking-[0.15em]">
                                    Direct Contact
                                </p>
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-white">
                                Let's talk.
                            </h3>

                            <p className="mt-1 text-[10px] leading-5 text-zinc-500">
                                Have an opportunity or want to discuss a project?
                                Feel free to reach out.
                            </p>

                            {/* Email */}
                            <div className="mt-6 rounded-xl border border-white/[0.07] bg-black/20 p-3">

                                <p className="text-[9px] font-medium uppercase tracking-wider text-zinc-500">
                                    Email Address
                                </p>

                                <a
                                    href={`mailto:${portfolio.email}`}
                                    className="
                                        mt-2 block break-all
                                        text-xs font-semibold text-white
                                        transition-colors duration-300
                                        hover:text-violet-300
                                    "
                                >
                                    {portfolio.email}
                                </a>

                            </div>

                            {/* Copy Email */}
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="
                                    mt-3 inline-flex items-center gap-2
                                    rounded-lg border border-white/10
                                    bg-white/[0.03] px-3 py-2
                                    text-[10px] font-semibold text-zinc-300
                                    transition-all duration-300
                                    hover:border-violet-400/30
                                    hover:bg-violet-500/10
                                    hover:text-violet-200
                                "
                            >
                                {copied ? (
                                    <Check size={12} className="text-emerald-400" />
                                ) : (
                                    <Copy size={12} />
                                )}

                                {copied ? 'Email copied!' : 'Copy email'}
                            </button>

                            {/* Divider */}
                            <div className="my-6 h-px bg-white/[0.07]" />

                            {/* Social Links */}
                            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-zinc-500">
                                Find me online
                            </p>

                            <div className="flex gap-2">

                                {socialLinks.map(({ label, href, icon: Icon }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target={label === 'Email' ? undefined : '_blank'}
                                        rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                                        aria-label={label}
                                        title={label}
                                        className="
                                            grid h-10 w-10 place-items-center
                                            rounded-xl border border-white/[0.07]
                                            bg-white/[0.02] text-zinc-400
                                            transition-all duration-300
                                            hover:-translate-y-1
                                            hover:border-violet-400/30
                                            hover:bg-violet-500/10
                                            hover:text-violet-300
                                        "
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}

                            </div>

                            {/* Availability */}
                            <div className="mt-6 flex items-center gap-2">

                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                </span>

                                <span className="text-[10px] text-zinc-400">
                                    Open to relevant opportunities
                                </span>

                            </div>

                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        onSubmit={submit}
                        className="
                            relative overflow-hidden
                            rounded-2xl border border-white/[0.07]
                            bg-zinc-950/80 p-5 sm:p-6
                            transition-all duration-300
                            hover:border-violet-400/15
                        "
                    >

                        {/* Top gradient */}
                        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

                        <div className="mb-6 flex items-start justify-between gap-3">

                            <div>
                                <h3 className="text-sm font-bold text-white">
                                    Send me a message
                                </h3>

                                <p className="mt-1 text-[10px] text-zinc-500">
                                    I'd love to hear from you.
                                </p>
                            </div>

                            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                                <Send size={15} />
                            </div>

                        </div>

                        {/* Name + Email */}
                        <div className="grid gap-4 sm:grid-cols-2">

                            <label className="block text-[10px] font-medium text-zinc-400">
                                Your Name

                                <input
                                    required
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    maxLength={80}
                                    placeholder="Enter your name"
                                    className="
                                        mt-2 w-full rounded-xl
                                        border border-white/[0.08]
                                        bg-white/[0.025] px-3 py-3
                                        text-xs text-white
                                        placeholder:text-zinc-600
                                        outline-none transition-all duration-300
                                        focus:border-violet-400/50
                                        focus:bg-violet-500/[0.04]
                                        focus:ring-2 focus:ring-violet-500/10
                                    "
                                />
                            </label>

                            <label className="block text-[10px] font-medium text-zinc-400">
                                Email Address

                                <input
                                    required
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    maxLength={254}
                                    placeholder="you@example.com"
                                    className="
                                        mt-2 w-full rounded-xl
                                        border border-white/[0.08]
                                        bg-white/[0.025] px-3 py-3
                                        text-xs text-white
                                        placeholder:text-zinc-600
                                        outline-none transition-all duration-300
                                        focus:border-violet-400/50
                                        focus:bg-violet-500/[0.04]
                                        focus:ring-2 focus:ring-violet-500/10
                                    "
                                />
                            </label>

                        </div>

                        {/* Message */}
                        <label className="mt-5 block text-[10px] font-medium text-zinc-400">
                            Your Message

                            <textarea
                                required
                                name="message"
                                rows={5}
                                maxLength={3000}
                                placeholder="Tell me about the opportunity or project..."
                                className="
                                    mt-2 w-full resize-y rounded-xl
                                    border border-white/[0.08]
                                    bg-white/[0.025] px-3 py-3
                                    text-xs leading-6 text-white
                                    placeholder:text-zinc-600
                                    outline-none transition-all duration-300
                                    focus:border-violet-400/50
                                    focus:bg-violet-500/[0.04]
                                    focus:ring-2 focus:ring-violet-500/10
                                "
                            />
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="
                                group mt-5 inline-flex w-full
                                items-center justify-center gap-2
                                rounded-xl bg-gradient-to-r
                                from-violet-500 to-fuchsia-500
                                px-4 py-3 text-[11px]
                                font-bold text-white
                                shadow-[0_5px_20px_rgba(139,92,246,0.15)]
                                transition-all duration-300
                                hover:-translate-y-0.5
                                hover:shadow-[0_8px_28px_rgba(139,92,246,0.3)]
                                active:translate-y-0
                            "
                        >
                            Send Message

                            <ArrowUpRight
                                size={14}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </button>

                        <p className="mt-3 text-center text-[9px] leading-4 text-zinc-600">
                            This form opens your default email application to send the message.
                        </p>

                    </form>

                </div>

                {/* Bottom message */}
                <div className="mt-8 flex items-center justify-center gap-2 text-center">

                    <Sparkles size={12} className="text-violet-400" />

                    <p className="text-[10px] text-zinc-500">
                        Always happy to connect, collaborate and learn.
                    </p>

                </div>

            </div>
        </section>
    );
}
