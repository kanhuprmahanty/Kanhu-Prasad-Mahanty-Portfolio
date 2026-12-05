
import { useEffect, useState } from 'react';

export default function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let ticking = false;

        const updateProgress = () => {
            const doc = document.documentElement;

            const scrollableHeight =
                doc.scrollHeight - window.innerHeight;

            const currentScroll = window.scrollY;

            const percentage =
                scrollableHeight > 0
                    ? Math.min(
                        100,
                        Math.max(0, (currentScroll / scrollableHeight) * 100)
                    )
                    : 0;

            setProgress(percentage);
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        };

        updateProgress();

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        });

        window.addEventListener('resize', updateProgress);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', updateProgress);
        };
    }, []);

    return (
        <div
            role="progressbar"
            aria-label="Page scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[3px] overflow-hidden bg-white/[0.04]"
        >
            <div
                className="relative h-full rounded-r-full bg-gradient-to-r from-violet-500 via-purple-400 to-blue-400 shadow-[0_0_10px_rgba(139,92,246,0.65)]"
                style={{
                    width: `${progress}%`,
                    transition: 'width 100ms linear',
                }}
            >
                <div className="absolute inset-0 bg-white/20 blur-[2px]" />
            </div>
        </div>
    );
}
