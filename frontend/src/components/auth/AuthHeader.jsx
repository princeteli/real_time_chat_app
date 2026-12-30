import { APP_NAME, AppLogo } from "../AppLogo";
import { ThemePresetPicker } from "../ThemePresetPicker";
import { ThemeToggle } from "../ThemeToggle";

function AuthHeader() {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/35 px-4 py-2.5 backdrop-blur-xl shadow-lg">
      <div className="flex items-center gap-3">
        <AppLogo size={32} className="rounded-xl ring-1 ring-white/20" alt="" />
        <div>
          <p className="truncate text-sm font-semibold tracking-tight text-white sm:text-[15px]">
            {APP_NAME}
          </p>
          <p className="truncate text-[11px] text-white/65">
            Real-time encrypted messaging
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300 sm:inline-flex">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live Sync
        </span>
        <ThemePresetPicker />
        <ThemeToggle />
      </div>
    </header>
  );
}

export default AuthHeader;
