import { useState } from "react";
import AuthActionPanel from "../components/auth/AuthActionPanel";
import AuthHeader from "../components/auth/AuthHeader";
import AuthHeroPanel from "../components/auth/AuthHeroPanel";

export const AUTH_BG_OPTIONS = [
  { id: "collage", label: "All 3", src: null },
  { id: "gojo", label: "Crimson", src: "/auth-bg/gojo.png" },
  { id: "hoodie", label: "Monochrome", src: "/auth-bg/hoodie.png" },
  { id: "samurai", label: "Ronin", src: "/auth-bg/samurai.png" },
];

function AuthBackground({ activeBg }) {
  const selected = AUTH_BG_OPTIONS.find((bg) => bg.id === activeBg);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]">
      {selected?.src ? (
        <img
          src={selected.src}
          alt=""
          className="h-full w-full scale-105 object-cover object-center opacity-75 transition-all duration-700"
        />
      ) : (
        <div className="grid h-full w-full grid-cols-1 sm:grid-cols-3">
          <div className="relative h-full overflow-hidden">
            <img
              src="/auth-bg/gojo.png"
              alt=""
              className="h-full w-full scale-105 object-cover object-center opacity-80 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/40 via-transparent to-black/50" />
          </div>
          <div className="relative hidden h-full overflow-hidden sm:block">
            <img
              src="/auth-bg/hoodie.png"
              alt=""
              className="h-full w-full scale-105 object-cover object-center opacity-80 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/50 via-transparent to-black/50" />
          </div>
          <div className="relative hidden h-full overflow-hidden sm:block">
            <img
              src="/auth-bg/samurai.png"
              alt=""
              className="h-full w-full scale-105 object-cover object-center opacity-80 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-l from-black/40 via-transparent to-black/50" />
          </div>
        </div>
      )}

      {/* Atmospheric gradient & vignette for crisp text readability */}
      <div className="absolute inset-0 bg-linear-to-br from-black/75 via-black/45 to-black/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(239,68,68,0.14),transparent_48%),radial-gradient(circle_at_75%_70%,rgba(56,189,248,0.14),transparent_50%)]" />
      <div className="absolute inset-0 backdrop-blur-[2px]" />
    </div>
  );
}

function AuthPage() {
  const [activeBg, setActiveBg] = useState("collage");

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden text-white">
      <AuthBackground activeBg={activeBg} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <AuthHeader />

        <main className="flex flex-1 flex-col items-center justify-center gap-8 py-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:py-10">
          <div className="w-full lg:col-span-7">
            <AuthHeroPanel activeBg={activeBg} onSelectBg={setActiveBg} />
          </div>

          <div className="w-full lg:col-span-5">
            <AuthActionPanel />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AuthPage;
