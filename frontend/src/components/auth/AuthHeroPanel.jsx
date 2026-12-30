import { Zap, ShieldCheck, Sparkles, Image as ImageIcon } from "lucide-react";
import { AUTH_BG_OPTIONS } from "../../pages/AuthPage";

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Delivery",
    desc: "Low-latency Socket.IO messaging with live typing & online presence.",
  },
  {
    icon: ImageIcon,
    title: "Rich Media",
    desc: "Share images and videos seamlessly with fast cloud delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Private & Secure",
    desc: "Protected sessions powered by Clerk authentication.",
  },
];

const AuthHeroPanel = ({ activeBg, onSelectBg }) => {
  return (
    <section className="flex flex-col justify-center space-y-6 text-left">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
        <Sparkles className="size-3.5 text-sky-400" />
        <span>Next-Gen Real-Time Chat</span>
      </div>

      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl sm:leading-[1.1]">
          Connect in real time.{" "}
          <span className="bg-linear-to-r from-rose-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
            Your world, your vibe.
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
          Jump into fast, distraction-free conversations with friends and teams. Sign in or create
          your account in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/12 bg-black/35 p-3.5 backdrop-blur-xl transition-colors hover:border-white/25 hover:bg-black/45"
          >
            <Icon className="mb-2 size-4 text-sky-400" />
            <h3 className="text-xs font-semibold text-white">{title}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-white/65">{desc}</p>
          </div>
        ))}
      </div>

      {/* Background switcher strip */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="text-[11px] font-medium uppercase tracking-wider text-white/55">
          Backdrop:
        </span>
        <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md">
          {AUTH_BG_OPTIONS.map((bg) => {
            const isActive = activeBg === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => onSelectBg(bg.id)}
                className={[
                  "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all",
                  isActive
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                {bg.src ? (
                  <img
                    src={bg.src}
                    alt=""
                    className="size-3.5 rounded-full object-cover ring-1 ring-black/20"
                  />
                ) : null}
                <span>{bg.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AuthHeroPanel;
