import { withTransform } from "../../lib/imageKit";
import { MessageVideo } from "./MessageVideo";

// Compress + size images for the bubble (q-auto works for images; f-auto picks WebP/AVIF).
const IMAGE_TRANSFORM = "q-auto,w-640,f-auto";

export function MessageBubble({ message }) {
  const isOwnMessage = message.role === "me";
  const hasImage = Boolean(message.imageUrl);
  const hasVideo = Boolean(message.videoUrl);

  return (
    <div className={`flex w-full ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[min(88%,28rem)] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed backdrop-blur-md sm:max-w-[min(72%,28rem)] ${
          isOwnMessage
            ? "rounded-br-md bg-[#a5b4fc] text-slate-950 shadow-[0_8px_24px_-6px_rgba(165,180,252,0.45)]"
            : "rounded-bl-md border border-white/12 bg-[#0b0e18]/88 text-white/95 shadow-lg"
        }`}
      >
        {hasImage ? (
          <img
            src={withTransform(message.imageUrl, IMAGE_TRANSFORM)}
            alt=""
            className="mb-2 max-h-48 max-w-full rounded-xl object-cover sm:max-h-60"
          />
        ) : null}
        {hasVideo ? <MessageVideo src={message.videoUrl} /> : null}
        {message.text ? (
          <p className="whitespace-pre-wrap wrap-break-word">{message.text}</p>
        ) : null}
        <p
          className={`mt-1 text-right text-[10px] tabular-nums ${
            isOwnMessage ? "text-slate-900/65" : "text-white/50"
          }`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
}
