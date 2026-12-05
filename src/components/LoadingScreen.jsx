
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [progress, setProgress] = useState(0);
    const [exiting, setExiting] = useState(false);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        let current = 0;
        let exitTimer;
        let removeTimer;

        const progressTimer = setInterval(() => {
            current = Math.min(current + Math.random() * 5 + 2, 100);
            setProgress(Math.floor(current));

            if (current >= 100) {
                clearInterval(progressTimer);

                exitTimer = setTimeout(() => {
                    setExiting(true);

                    removeTimer = setTimeout(() => {
                        setVisible(false);
                    }, 900);
                }, 350);
            }
        }, 75);

        return () => {
            clearInterval(progressTimer);
            clearTimeout(exitTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!visible) return null;

    return (
        <>
            <style>{`

            /* =====================================
               KPM PREMIUM PORTFOLIO PRELOADER
            ===================================== */

            .kpm-loader {
                position: fixed;
                inset: 0;
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
                background: #09090b;
                color: #ffffff;
                font-family: inherit;
                isolation: isolate;
                opacity: 1;
                transition: opacity .9s ease;
            }

            .kpm-loader-exit {
                opacity: 0;
                pointer-events: none;
            }

            /* Ambient lighting */

            .loader-ambient {
                position: absolute;
                width: 520px;
                height: 520px;
                border-radius: 50%;
                background: radial-gradient(
                    circle,
                    rgba(124,58,237,.13),
                    rgba(59,130,246,.07) 35%,
                    transparent 70%
                );
                filter: blur(45px);
                animation: ambientPulse 5s ease-in-out infinite alternate;
                z-index: -2;
            }

            @keyframes ambientPulse {
                from {
                    transform: scale(.85);
                    opacity: .5;
                }
                to {
                    transform: scale(1.2);
                    opacity: 1;
                }
            }

            /* Background grid */

            .loader-grid {
                position: absolute;
                inset: 0;
                opacity: .12;
                background-image:
                    linear-gradient(
                        rgba(255,255,255,.035) 1px,
                        transparent 1px
                    ),
                    linear-gradient(
                        90deg,
                        rgba(255,255,255,.035) 1px,
                        transparent 1px
                    );
                background-size: 65px 65px;
                mask-image: radial-gradient(
                    ellipse at center,
                    black,
                    transparent 80%
                );
                z-index: -1;
            }

            /* Floating particles */

            .loader-particles {
                position: absolute;
                inset: 0;
                pointer-events: none;
            }

            .particle {
                position: absolute;
                left: var(--x);
                top: var(--y);
                width: 3px;
                height: 3px;
                border-radius: 50%;
                background: #a78bfa;
                opacity: 0;
                box-shadow: 0 0 12px rgba(139,92,246,.8);
                animation: particleFloat 5s ease-in-out infinite;
                animation-delay: calc(var(--i) * -.4s);
            }

            @keyframes particleFloat {
                0%,100% {
                    transform: translateY(15px);
                    opacity: 0;
                }
                50% {
                    transform: translateY(-30px);
                    opacity: .6;
                }
            }

            /* Main content */

            .loader-content {
                position: relative;
                display: flex;
                align-items: center;
                flex-direction: column;
                text-align: center;
                padding: 24px;
                animation: contentReveal 1s ease both;
                transition: transform .8s ease, opacity .8s ease;
            }

            .content-exit {
                opacity: 0;
                transform: translateY(-35px) scale(.92);
            }

            @keyframes contentReveal {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            /* KPM Monogram */

            .monogram-wrapper {
                position: relative;
                width: 112px;
                height: 112px;
                margin-bottom: 34px;
                display: grid;
                place-items: center;
            }

            .monogram-glow {
                position: absolute;
                inset: -30px;
                border-radius: 50%;
                background: radial-gradient(
                    circle,
                    rgba(139,92,246,.22),
                    transparent 70%
                );
                filter: blur(15px);
                animation: monogramGlow 3s ease-in-out infinite alternate;
            }

            @keyframes monogramGlow {
                from {
                    transform: scale(.85);
                    opacity: .5;
                }
                to {
                    transform: scale(1.2);
                    opacity: 1;
                }
            }

            .monogram-border {
                position: relative;
                width: 100%;
                height: 100%;
                padding: 1px;
                border-radius: 29px;
                background: conic-gradient(
                    from 0deg,
                    #8b5cf6,
                    #3b82f6,
                    #ffffff,
                    #8b5cf6
                );
                animation: borderRotate 5s linear infinite;
                box-shadow: 0 0 35px rgba(139,92,246,.16);
            }

            @keyframes borderRotate {
                to {
                    filter: hue-rotate(360deg);
                }
            }

            .monogram-inner {
                width: 100%;
                height: 100%;
                border-radius: 28px;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 2px;
                background: #101014;
                font-size: 35px;
                font-weight: 900;
                letter-spacing: -3px;
            }

            .letter-k,
            .letter-p,
            .letter-m {
                opacity: 0;
                filter: blur(10px);
                transform: translateY(12px) scale(.85);
                animation: letterReveal .8s ease forwards;
            }

            .letter-p {
                animation-delay: .2s;
            }

            .letter-m {
                animation-delay: .4s;
            }

            @keyframes letterReveal {
                to {
                    opacity: 1;
                    filter: blur(0);
                    transform: translateY(0) scale(1);
                }
            }

            .monogram-orbit {
                position: absolute;
                inset: -13px;
                border: 1px solid transparent;
                border-top-color: rgba(167,139,250,.65);
                border-radius: 35px;
                animation: orbitRotate 4s linear infinite;
            }

            @keyframes orbitRotate {
                to {
                    transform: rotate(360deg);
                }
            }

            /* Brand name */

            .loader-brand {
                animation: fadeUp .8s ease .65s both;
            }

            .loader-brand h1 {
                font-size: clamp(18px,4vw,27px);
                font-weight: 700;
                letter-spacing: .18em;
                margin: 0;
                color: #fafafa;
            }

            .brand-line {
                width: 0;
                height: 1px;
                margin: 17px auto 0;
                background: linear-gradient(
                    90deg,
                    transparent,
                    #8b5cf6,
                    #60a5fa,
                    transparent
                );
                animation: lineExpand 1s ease 1.1s forwards;
            }

            @keyframes lineExpand {
                to {
                    width: 85%;
                }
            }

            /* Developer role */

            .loader-role {
                margin-top: 23px;
                color: #a78bfa;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: .35em;
                animation: fadeUp .8s ease .9s both;
            }

            .loader-tagline {
                margin-top: 13px;
                color: #71717a;
                font-size: 12px;
                line-height: 1.9;
                letter-spacing: .04em;
                animation: fadeUp .8s ease 1.1s both;
            }

            @keyframes fadeUp {
                from {
                    opacity: 0;
                    transform: translateY(12px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            /* Progress section */

            .loader-progress {
                position: absolute;
                bottom: 65px;
                width: min(320px,calc(100% - 60px));
            }

            .progress-info,
            .progress-footer {
                display: flex;
                align-items: center;
                justify-content: space-between;
            }

            .progress-info {
                margin-bottom: 12px;
                color: #71717a;
                font-size: 9px;
                font-weight: 700;
                letter-spacing: .17em;
            }

            .progress-number {
                color: #c4b5fd;
                font-variant-numeric: tabular-nums;
            }

            .progress-track {
                position: relative;
                height: 2px;
                overflow: hidden;
                background: #27272a;
                border-radius: 20px;
            }

            .progress-fill {
                position: relative;
                height: 100%;
                border-radius: inherit;
                background: linear-gradient(
                    90deg,
                    #8b5cf6,
                    #6366f1,
                    #60a5fa
                );
                transition: width .1s linear;
                box-shadow: 0 0 12px rgba(139,92,246,.5);
            }

            .progress-fill::after {
                content: "";
                position: absolute;
                top: 0;
                right: 0;
                width: 45px;
                height: 100%;
                background: linear-gradient(
                    90deg,
                    transparent,
                    white,
                    transparent
                );
                animation: progressShine 1.2s linear infinite;
            }

            @keyframes progressShine {
                from {
                    transform: translateX(-50px);
                }
                to {
                    transform: translateX(50px);
                }
            }

            .progress-footer {
                margin-top: 12px;
                color: #52525b;
                font-size: 8px;
                letter-spacing: .13em;
            }

            .loader-version {
                position: absolute;
                bottom: 22px;
                right: 28px;
                font-size: 9px;
                color: #52525b;
                letter-spacing: .1em;
            }

            /* Mobile responsive */

            @media (max-width:480px) {
                .monogram-wrapper {
                    width: 95px;
                    height: 95px;
                }

                .monogram-inner {
                    font-size: 31px;
                }

                .loader-brand h1 {
                    font-size: 17px;
                    letter-spacing: .12em;
                }

                .loader-role {
                    font-size: 8px;
                    letter-spacing: .25em;
                }

                .loader-tagline {
                    font-size: 11px;
                }

                .loader-progress {
                    bottom: 65px;
                }

                .loader-version {
                    right: 16px;
                }
            }

            /* Reduced motion */

            @media (prefers-reduced-motion: reduce) {
                .kpm-loader *,
                .kpm-loader *::before,
                .kpm-loader *::after {
                    animation-duration: .01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: .01ms !important;
                }
            }

            `}</style>

            <div className={`kpm-loader ${exiting ? "kpm-loader-exit" : ""}`}>

                {/* Ambient background */}
                <div className="loader-ambient" />
                <div className="loader-grid" />

                {/* Floating particles */}
                <div className="loader-particles">
                    {Array.from({ length: 16 }).map((_, i) => (
                        <span
                            key={i}
                            className="particle"
                            style={{
                                "--i": i,
                                "--x": `${(i * 37) % 100}%`,
                                "--y": `${(i * 61) % 100}%`,
                            }}
                        />
                    ))}
                </div>

                {/* Main content */}
                <div className={`loader-content ${exiting ? "content-exit" : ""}`}>

                    {/* KPM Monogram */}
                    <div className="monogram-wrapper">
                        <div className="monogram-glow" />

                        <div className="monogram-border">
                            <div className="monogram-inner">
                                <span className="letter-k">K</span>
                                <span className="letter-p">P</span>
                                <span className="letter-m">M</span>
                            </div>
                        </div>

                        <div className="monogram-orbit" />
                    </div>

                    {/* Full brand name */}
                    <div className="loader-brand">
                        <h1>KANHU PRASAD MAHANTY</h1>
                        <div className="brand-line" />
                    </div>

                    {/* Designation */}
                    <p className="loader-role">
                        FULL STACK JAVA DEVELOPER
                    </p>

                    {/* Tagline */}
                    <p className="loader-tagline">
                        Building scalable backend systems
                        <br />
                        and modern web applications.
                    </p>
                </div>

                {/* Bottom progress */}
                <div className="loader-progress">

                    <div className="progress-info">
                        <span>INITIALIZING EXPERIENCE</span>

                        <span className="progress-number">
                            {String(progress).padStart(2, "0")}%
                        </span>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <div className="progress-footer">
                        <span>KPM / PORTFOLIO</span>
                        <span>DESIGNED TO BUILD</span>
                    </div>
                </div>

                {/* Version */}
                <span className="loader-version">
                    © 2026 KPM
                </span>

            </div>
        </>
    );
}
