const cardClassName = [
  "relative overflow-hidden rounded-[1.75rem]",
  "border border-white/18 bg-black/50 backdrop-blur-2xl",
  "shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.08)_inset]",
].join(" ");

export function AuthCardShell({ children }) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-md">
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-[1.85rem] bg-linear-to-b from-white/30 via-white/10 to-transparent opacity-80"
        />

        <div className={cardClassName}>
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-10 size-52 rounded-full bg-sky-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-12 -left-16 size-52 rounded-full bg-rose-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/45 to-transparent"
          />

          <div className="relative px-6 pb-7 pt-7 sm:px-8 sm:pb-8 sm:pt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
