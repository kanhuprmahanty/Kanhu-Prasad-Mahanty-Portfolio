
export default function SectionHeading({ eyebrow, title, text }) {
    return (
        <div className="max-w-3xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-gradient-to-r from-violet-400 to-blue-400" />

                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-violet-300 sm:text-xs">
                    {eyebrow}
                </p>
            </div>

            {/* Main Heading */}
            <h2 className="mt-5 text-3xl font-black leading-[1.15] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-[3.4rem]">
                {title}
            </h2>

            {/* Description */}
            {text && (
                <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
                    {text}
                </p>
            )}

            {/* Decorative accent */}
            <div className="mt-7 flex items-center gap-2">
                <span className="h-1 w-9 rounded-full bg-violet-400" />
                <span className="h-1 w-2 rounded-full bg-blue-400/70" />
                <span className="h-1 w-1 rounded-full bg-white/20" />
            </div>

        </div>
    );
}
