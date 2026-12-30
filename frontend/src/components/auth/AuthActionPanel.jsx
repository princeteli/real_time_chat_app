import { useState } from "react";
import { useClerk } from "@clerk/react";
import { ArrowRight, Lock, LogIn, UserPlus } from "lucide-react";
import { AuthCardShell } from "./AuthCardShell";

const AuthActionPanel = () => {
  const [mode, setMode] = useState("login");
  const { openSignIn, openSignUp } = useClerk();

  const isLogin = mode === "login";

  const handleContinue = () => {
    if (isLogin) {
      openSignIn();
    } else {
      openSignUp();
    }
  };

  return (
    <AuthCardShell>
      {/* Segmented Login / Register Switcher */}
      <div className="mb-7 grid grid-cols-2 rounded-2xl border border-white/12 bg-black/35 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={[
            "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all sm:text-sm",
            isLogin
              ? "bg-white text-zinc-950 shadow-md"
              : "text-white/70 hover:text-white",
          ].join(" ")}
        >
          <LogIn className="size-4" />
          <span>Sign In</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("register")}
          className={[
            "flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all sm:text-sm",
            !isLogin
              ? "bg-white text-zinc-950 shadow-md"
              : "text-white/70 hover:text-white",
          ].join(" ")}
        >
          <UserPlus className="size-4" />
          <span>Register</span>
        </button>
      </div>

      {/* Heading & Copy */}
      <div className="space-y-2 text-center">
        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-inner">
          {isLogin ? <LogIn className="size-5 text-sky-300" /> : <UserPlus className="size-5 text-rose-300" />}
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white">
          {isLogin ? "Welcome back" : "Create your account"}
        </h2>
        <p className="text-sm leading-relaxed text-white/70">
          {isLogin
            ? "Sign in to pick up your conversations right where you left off."
            : "Join now to start chatting in real time with instant media sharing."}
        </p>
      </div>

      {/* Primary Action */}
      <div className="mt-7 space-y-3">
        <button
          type="button"
          onClick={handleContinue}
          className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-r from-rose-500 via-sky-500 to-indigo-500 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(56,189,248,0.55)] transition-all hover:scale-[1.01] hover:brightness-110 active:scale-[0.99]"
        >
          <span>{isLogin ? "Continue to Sign In" : "Create Free Account"}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <button
          type="button"
          onClick={() => setMode(isLogin ? "register" : "login")}
          className="w-full rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          {isLogin ? "New here? Switch to Register" : "Already have an account? Switch to Sign In"}
        </button>
      </div>

      {/* Security Footer */}
      <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-white/10 pt-5 text-[11px] text-white/55">
        <Lock className="size-3.5 text-emerald-400" />
        <span>Protected by Clerk Authentication</span>
      </div>
    </AuthCardShell>
  );
};

export default AuthActionPanel;
