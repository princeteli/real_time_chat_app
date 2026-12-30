import { Avatar, Button } from "@heroui/react";
import { ChevronLeftIcon, Volume2Icon, VolumeXIcon, XIcon } from "lucide-react";
import { AppLogo } from "../AppLogo";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";
import { WallpaperPicker } from "../WallpaperPicker";
import { useWallpaper } from "../../context/wallpaper";
import { WALLPAPERS } from "../../data/wallpapers";
import { useChatStore } from "../../store/useChatStore";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";

const QUICK_WALLPAPER_IDS = [
  "lofi-dusk",
  "gojo-crimson",
  "hoodie-mono",
  "ronin-sunset",
  "ventura-dark",
  "sonoma-horizon",
];

export function ChatHeader() {
  const isSoundEnabled = useChatStore((state) => state.isSoundEnabled);
  const setActiveConversationId = useChatStore((state) => state.setActiveConversationId);
  const setSoundEnabled = useChatStore((state) => state.setSoundEnabled);
  const { wallpaper, wallpaperId, setWallpaperId } = useWallpaper();

  const { activeConversation, isLargeScreen } = useSelectedConversation();

  const quickWallpapers = QUICK_WALLPAPER_IDS.map((id) =>
    WALLPAPERS.find((item) => item.id === id),
  ).filter(Boolean);

  return (
    <header className="sticky top-0 z-10 flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#0d111e]/75 px-3 py-2.5 backdrop-blur-xl sm:px-5">
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {activeConversation && !isLargeScreen ? (
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            className="shrink-0 text-white hover:bg-white/10"
            onPress={() => setActiveConversationId(null)}
          >
            <ChevronLeftIcon className="size-5" strokeWidth={2.25} />
          </Button>
        ) : null}

        {activeConversation ? (
          <>
            <AvatarWithOnlineIndicator isOnline={activeConversation.peer.isOnline ?? true}>
              <Avatar className="size-9 shrink-0 ring-1 ring-white/15">
                <Avatar.Image
                  alt={activeConversation.peer.name}
                  src={activeConversation.peer.avatarUrl}
                />
                <Avatar.Fallback className="bg-[#a5b4fc] text-xs font-bold text-slate-950">
                  {activeConversation.peer.initials}
                </Avatar.Fallback>
              </Avatar>
            </AvatarWithOnlineIndicator>

            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold leading-tight text-white">
                {activeConversation.peer.name}
              </p>
              <p className="truncate text-xs">
                {activeConversation.peer.isOnline ? (
                  <span className="font-medium text-[#a5b4fc]">online</span>
                ) : (
                  <span className="text-white/50">offline</span>
                )}
              </p>
            </div>
          </>
        ) : (
          <div className="flex min-w-0 items-center gap-2.5">
            <AppLogo size={32} className="rounded-xl ring-1 ring-white/15" />
            <p className="truncate text-sm font-medium text-white/70">Select a conversation</p>
          </div>
        )}
      </div>

      {/* Right side: Quick wallpaper switcher + controls */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div className="hidden items-center gap-2 md:flex">
          <span className="text-xs font-medium text-white/70">{wallpaper.label}</span>
          <div className="flex items-center gap-1">
            {quickWallpapers.map((item) => {
              const isSelected = item.id === wallpaperId;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  onClick={() => setWallpaperId(item.id)}
                  className={`size-8 overflow-hidden rounded-lg transition-all ${
                    isSelected
                      ? "ring-2 ring-white shadow-md scale-105"
                      : "opacity-75 ring-1 ring-white/20 hover:opacity-100 hover:scale-105"
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <WallpaperPicker />

        <Button
          variant="ghost"
          size="sm"
          isIconOnly
          className="shrink-0 text-white/80 hover:bg-white/10 hover:text-white"
          aria-pressed={isSoundEnabled}
          onPress={() => setSoundEnabled(!isSoundEnabled)}
        >
          {isSoundEnabled ? (
            <Volume2Icon className="size-4.5" strokeWidth={2} aria-hidden />
          ) : (
            <VolumeXIcon className="size-4.5" strokeWidth={2} aria-hidden />
          )}
        </Button>

        {activeConversation ? (
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            className="shrink-0 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Close chat"
            onPress={() => setActiveConversationId(null)}
          >
            <XIcon className="size-4.5" strokeWidth={2} aria-hidden />
          </Button>
        ) : null}
      </div>
    </header>
  );
}
