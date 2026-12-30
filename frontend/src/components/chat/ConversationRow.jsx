import { Avatar } from "@heroui/react";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";

export function ConversationRow({ user, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-all ${
        selected
          ? "border border-white/12 bg-white/10 shadow-sm"
          : "border border-transparent hover:bg-white/6"
      }`}
    >
      <AvatarWithOnlineIndicator isOnline={user.isOnline ?? true}>
        <Avatar className="size-10 shrink-0 ring-1 ring-white/15">
          <Avatar.Image alt={user.name} src={user.avatarUrl} />
          <Avatar.Fallback className="bg-[#a5b4fc] text-xs font-bold text-slate-950">
            {user.initials}
          </Avatar.Fallback>
        </Avatar>
      </AvatarWithOnlineIndicator>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-semibold text-white">{user.name}</p>
        </div>
        <p className="truncate text-xs text-white/55">
          {user.isOnline ? "online" : "tap to message"}
        </p>
      </div>
    </button>
  );
}
