
import { useEffect, useRef } from "react";

export default function Cursor() {
    const cursorRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;

        if (!cursor) return;

        const finePointer = window.matchMedia("(pointer: fine)");
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (!finePointer.matches || reducedMotion.matches) return;

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let currentX = mouseX;
        let currentY = mouseY;

        let targetX = mouseX;
        let targetY = mouseY;

        let frame;
        let lastMove = performance.now();

        let magneticElement = null;

        const dot = cursor.querySelector(".cursor-core");
        const orb = cursor.querySelector(".cursor-orb");
        const aura = cursor.querySelector(".cursor-aura");
        const trails = cursor.querySelectorAll(".cursor-trail");

        const lerp = (start, end, amount) =>
            start + (end - start) * amount;

        const setPosition = (element, x, y) => {
            element.style.transform =
                `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        };

        const move = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            lastMove = performance.now();

            if (dot) {
                setPosition(dot, mouseX, mouseY);
            }

            if (magneticElement) {
                const rect = magneticElement.getBoundingClientRect();

                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const strength =
                    magneticElement.dataset.cursorMagnet !== undefined
                        ? 0.22
                        : 0.08;

                targetX = mouseX + (centerX - mouseX) * strength;
                targetY = mouseY + (centerY - mouseY) * strength;
            } else {
                targetX = mouseX;
                targetY = mouseY;
            }
        };

        const animate = (time) => {
            currentX = lerp(currentX, targetX, 0.14);
            currentY = lerp(currentY, targetY, 0.14);

            setPosition(orb, currentX, currentY);
            setPosition(aura, currentX, currentY);

            trails.forEach((trail, index) => {
                const delay = 0.075 + index * 0.045;

                const trailX = lerp(
                    Number(trail.dataset.x || currentX),
                    currentX,
                    delay
                );

                const trailY = lerp(
                    Number(trail.dataset.y || currentY),
                    currentY,
                    delay
                );

                trail.dataset.x = trailX;
                trail.dataset.y = trailY;

                setPosition(trail, trailX, trailY);
            });

            if (time - lastMove > 1500) {
                cursor.classList.add("cursor-idle");
            } else {
                cursor.classList.remove("cursor-idle");
            }

            frame = requestAnimationFrame(animate);
        };

        const getInteractive = (target) => {
            if (!(target instanceof Element)) return null;

            return target.closest(
                "a, button, [role='button'], input, textarea, select, " +
                "[data-cursor], [data-cursor-magnet]"
            );
        };

        const pointerOver = (e) => {
            const element = getInteractive(e.target);

            if (element === magneticElement) return;

            magneticElement = element;

            cursor.classList.remove(
                "cursor-hover",
                "cursor-text",
                "cursor-view",
                "cursor-link"
            );

            if (!element) {
                targetX = mouseX;
                targetY = mouseY;
                return;
            }

            cursor.classList.add("cursor-hover");

            const mode = element.dataset.cursor;

            if (mode === "text" || element.matches("input, textarea")) {
                cursor.classList.add("cursor-text");
            } else if (mode === "view") {
                cursor.classList.add("cursor-view");
            } else if (element.matches("a")) {
                cursor.classList.add("cursor-link");
            }
        };

        const click = () => {
            cursor.classList.remove("cursor-click");

            void cursor.offsetWidth;

            cursor.classList.add("cursor-click");
        };

        const pointerLeave = () => {
            cursor.classList.add("cursor-hidden");
        };

        const pointerEnter = () => {
            cursor.classList.remove("cursor-hidden");
        };

        document.addEventListener("pointermove", move, {
            passive: true,
        });

        document.addEventListener("pointerover", pointerOver);
        document.addEventListener("pointerout", pointerOver);
        document.addEventListener("pointerdown", click);
        document.addEventListener("pointerleave", pointerLeave);
        document.addEventListener("pointerenter", pointerEnter);

        frame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(frame);

            document.removeEventListener("pointermove", move);
            document.removeEventListener("pointerover", pointerOver);
            document.removeEventListener("pointerout", pointerOver);
            document.removeEventListener("pointerdown", click);
            document.removeEventListener("pointerleave", pointerLeave);
            document.removeEventListener("pointerenter", pointerEnter);
        };
    }, []);

    return (
        <>
            <style>{`
        /* =========================================
           KPM PREMIUM CUSTOM CURSOR
        ========================================= */

        @media (pointer: fine) and (prefers-reduced-motion: no-preference) {

          body,
          body * {
            cursor: none !important;
          }

          .kpm-cursor {
            position: fixed;
            inset: 0;
            z-index: 99999;
            pointer-events: none;
            overflow: visible;
            opacity: 1;
            transition: opacity .3s ease;
          }

          .kpm-cursor.cursor-hidden {
            opacity: 0;
          }

          /* Main glowing core */

          .cursor-core {
            position: fixed;
            top: 0;
            left: 0;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow:
              0 0 8px #ffffff,
              0 0 18px #a78bfa,
              0 0 28px #8b5cf6;
            z-index: 5;
            will-change: transform;
          }

          /* Outer glass orb */

          .cursor-orb {
            position: fixed;
            top: 0;
            left: 0;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            border: 1px solid rgba(196, 181, 253, .65);
            background: rgba(139, 92, 246, .055);
            box-shadow:
              inset 0 0 12px rgba(167, 139, 250, .12),
              0 0 18px rgba(139, 92, 246, .12);
            z-index: 4;
            will-change: transform, width, height;
            transition:
              width .35s cubic-bezier(.2,.8,.2,1),
              height .35s cubic-bezier(.2,.8,.2,1),
              border-color .3s ease,
              background .3s ease,
              box-shadow .3s ease;
          }

          /* Violet and blue atmosphere */

          .cursor-aura {
            position: fixed;
            top: 0;
            left: 0;
            width: 105px;
            height: 105px;
            border-radius: 50%;
            background: radial-gradient(
              circle,
              rgba(139, 92, 246, .16) 0%,
              rgba(124, 58, 237, .09) 32%,
              rgba(59, 130, 246, .06) 55%,
              transparent 72%
            );
            z-index: 1;
            opacity: .8;
            will-change: transform;
            transition: opacity .4s ease;
          }

          /* Soft trailing layers */

          .cursor-trail {
            position: fixed;
            top: 0;
            left: 0;
            width: 13px;
            height: 13px;
            border-radius: 50%;
            background: radial-gradient(
              circle,
              rgba(167, 139, 250, .28),
              rgba(96, 165, 250, .08),
              transparent 75%
            );
            z-index: 2;
            opacity: .65;
            pointer-events: none;
            will-change: transform;
          }

          .cursor-trail:nth-of-type(5) {
            opacity: .35;
            width: 19px;
            height: 19px;
          }

          /* Hover state */

          .cursor-hover .cursor-orb {
            width: 58px;
            height: 58px;
            border-color: rgba(196, 181, 253, .95);
            background: rgba(139, 92, 246, .12);
            box-shadow:
              inset 0 0 18px rgba(167, 139, 250, .15),
              0 0 24px rgba(139, 92, 246, .22),
              0 0 45px rgba(59, 130, 246, .09);
          }

          .cursor-hover .cursor-aura {
            opacity: 1;
          }

          /* Link state */

          .cursor-link .cursor-orb {
            border-color: #a78bfa;
            box-shadow:
              0 0 15px rgba(167, 139, 250, .3),
              0 0 35px rgba(124, 58, 237, .15);
          }

          /* Text state */

          .cursor-text .cursor-orb {
            width: 48px;
            height: 48px;
            border-radius: 8px;
            border-color: rgba(167, 139, 250, .85);
          }

          .cursor-text .cursor-orb::after {
            content: "T";
            position: absolute;
            inset: 0;
            display: grid;
            place-items: center;
            color: white;
            font-size: 13px;
            font-weight: 500;
          }

          .cursor-text .cursor-core {
            opacity: 0;
          }

          /* View state */

          .cursor-view .cursor-orb {
            width: 76px;
            height: 76px;
            background: rgba(139, 92, 246, .15);
            border-color: rgba(196, 181, 253, .9);
          }

          .cursor-view .cursor-orb::after {
            content: "VIEW";
            position: absolute;
            inset: 0;
            display: grid;
            place-items: center;
            color: white;
            font-size: 10px;
            letter-spacing: 2px;
            font-weight: 600;
          }

          .cursor-view .cursor-core {
            opacity: 0;
          }

          /* Click ripple */

          .cursor-click .cursor-orb::before {
            content: "";
            position: absolute;
            inset: -5px;
            border: 1px solid rgba(196, 181, 253, .9);
            border-radius: inherit;
            animation: kpm-ripple .55s ease-out forwards;
          }

          .cursor-click .cursor-core {
            animation: kpm-click .28s ease-out;
          }

          @keyframes kpm-ripple {
            from {
              transform: scale(.8);
              opacity: .9;
            }
            to {
              transform: scale(1.8);
              opacity: 0;
            }
          }

          @keyframes kpm-click {
            0% { scale: 1; }
            40% { scale: .55; }
            100% { scale: 1; }
          }

          /* Idle breathing */

          .cursor-idle .cursor-aura {
            animation: kpm-breathe 3s ease-in-out infinite;
          }

          .cursor-idle .cursor-orb {
            animation: kpm-orb-breathe 3s ease-in-out infinite;
          }

          @keyframes kpm-breathe {
            0%, 100% {
              opacity: .55;
              scale: 1;
            }
            50% {
              opacity: .9;
              scale: 1.12;
            }
          }

          @keyframes kpm-orb-breathe {
            0%, 100% { border-color: rgba(196,181,253,.5); }
            50% { border-color: rgba(196,181,253,.85); }
          }

          /* Touch / accessibility safety */

          @media (prefers-reduced-motion: reduce) {
            .kpm-cursor {
              display: none !important;
            }
            body, body * {
              cursor: auto !important;
            }
          }
        }
      `}</style>

            <div className="kpm-cursor" ref={cursorRef}>
                <span className="cursor-aura" />

                <span className="cursor-trail" />
                <span className="cursor-trail" />
                <span className="cursor-trail" />

                <span className="cursor-orb" />
                <span className="cursor-core" />
            </div>
        </>
    );
}
