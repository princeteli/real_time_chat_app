import { ImageIcon, LoaderIcon } from "lucide-react";
import { useRef } from "react";
import useKeyboardSound from "../../hooks/useKeyboardSound";
import { useChatStore } from "../../store/useChatStore";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";

export function ChatComposer() {
  const composerText = useChatStore((state) => state.composerText);
  const isSoundEnabled = useChatStore((state) => state.isSoundEnabled);
  const sendMediaMessage = useChatStore((state) => state.sendMediaMessage);
  const isSendingMedia = useChatStore((state) => state.isSendingMedia);
  const sendTextMessage = useChatStore((state) => state.sendTextMessage);
  const setComposerText = useChatStore((state) => state.setComposerText);
  const { activeConversationId } = useSelectedConversation();
  const { playRandomKeyStrokeSound } = useKeyboardSound();
  const mediaInputRef = useRef(null);

  const playSoundIfEnabled = () => {
    if (isSoundEnabled) playRandomKeyStrokeSound();
  };

  const handleSend = async () => {
    const didSendMessage = await sendTextMessage(activeConversationId);
    if (didSendMessage) playSoundIfEnabled();
  };

  const handleComposerTextChange = (event) => {
    setComposerText(event.target.value);
    playSoundIfEnabled();
  };

  const handleMediaPick = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const didSendMessage = await sendMediaMessage({
      conversationId: activeConversationId,
      file,
    });

    if (didSendMessage) playSoundIfEnabled();
  };

  return (
    <footer className="shrink-0 px-3 pb-3 pt-1 sm:px-5 sm:pb-4">
      {isSendingMedia ? (
        <div className="mx-auto mb-2 flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-[#0b0e18]/90 px-4 py-2 text-xs text-white/80 backdrop-blur-xl">
          <LoaderIcon
            className="size-3.5 shrink-0 animate-spin text-[#a5b4fc]"
            strokeWidth={2}
            aria-hidden
          />
          <span className="truncate">Uploading media...</span>
        </div>
      ) : null}

      <div className="mx-auto flex w-full items-center gap-2 rounded-full border border-white/12 bg-[#0b0e18]/88 px-2 py-1.5 backdrop-blur-xl shadow-2xl">
        <input
          ref={mediaInputRef}
          type="file"
          accept="image/*,video/*"
          className="sr-only"
          disabled={isSendingMedia}
          tabIndex={-1}
          aria-hidden
          onChange={handleMediaPick}
        />

        <button
          type="button"
          disabled={isSendingMedia}
          onClick={() => mediaInputRef.current?.click()}
          aria-label="Attach image or video"
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-40"
        >
          <ImageIcon className="size-5" strokeWidth={1.9} />
        </button>

        <textarea
          rows={1}
          value={composerText}
          onChange={handleComposerTextChange}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSend();
            }
          }}
          placeholder="Message likho..."
          className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-sm text-white placeholder:text-white/45 focus:outline-none"
        />

        <button
          type="button"
          disabled={!composerText.trim()}
          onClick={handleSend}
          className="shrink-0 rounded-full bg-[#a5b4fc] px-5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition-all hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
        >
          Send
        </button>
      </div>
    </footer>
  );
}
