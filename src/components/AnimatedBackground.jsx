
export default function AnimatedBackground() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080810]"
        >
            {/* Violet ambient glow */}
            <div className="absolute left-[-12rem] top-[-12rem] h-[28rem] w-[28rem] rounded-full bg-violet-600/[0.10] blur-[100px] animate-pulse-soft" />

            {/* Fuchsia ambient glow */}
            <div className="absolute bottom-[-12rem] right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/[0.09] blur-[110px] animate-pulse-soft" />

            {/* Subtle blue accent */}
            <div className="absolute left-[45%] top-[35%] h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-blue-500/[0.045] blur-[120px]" />

            {/* Grid texture */}
            <div className="grid-bg absolute inset-0 opacity-40" />

            {/* Noise texture */}
            <div className="noise absolute inset-0 opacity-[0.12]" />

            {/* Bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080810] to-transparent" />
        </div>
    );
}
