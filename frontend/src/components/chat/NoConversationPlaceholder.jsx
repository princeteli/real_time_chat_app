import { MessageCircleIcon } from "lucide-react";

export function NoConversationPlaceholder() {
  return (
    <div className="flex min-h-48 flex-1 flex-col items-center justify-center gap-4 px-4 py-12 text-center sm:gap-5 sm:px-8 sm:py-16">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/12 bg-black/45 px-8 py-10 backdrop-blur-xl shadow-2xl">
        <div
          className="flex size-16 items-center justify-center rounded-2xl border border-[#a5b4fc]/30 bg-[#a5b4fc]/15"
          aria-hidden
        >
          <MessageCircleIcon className="size-8 text-[#a5b4fc]" strokeWidth={1.5} />
        </div>
        <div className="max-w-72 space-y-1.5">
          <h2 className="text-base font-semibold tracking-tight text-white sm:text-lg">
            Select a chat to start
          </h2>
          <p className="text-xs leading-relaxed text-white/65 sm:text-sm">
            Pick a conversation from the sidebar to read messages and reply in real time.
          </p>
        </div>
      </div>
    </div>
  );
}
