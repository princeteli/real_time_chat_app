import { getInitials, useSelectedConversation } from "../../hooks/useSelectedConversation";
import { useAuthStore } from "../../store/useAuthStore";
import { useChatStore } from "../../store/useChatStore";
import { APP_NAME, AppLogo } from "../AppLogo";
import { UserButton } from "@clerk/react";
import { SearchIcon, XIcon, MessageSquareIcon, UsersIcon } from "lucide-react";
import { ConversationRow } from "./ConversationRow";

function mapUserForList(user, onlineUsers) {
  return {
    conversationId: user._id,
    id: user._id,
    name: user.fullName,
    avatarUrl: user.profilePic,
    initials: getInitials(user.fullName),
    isOnline: onlineUsers.includes(user._id),
    peer: {
      name: user.fullName,
      avatarUrl: user.profilePic,
      initials: getInitials(user.fullName),
      isOnline: onlineUsers.includes(user._id),
    },
  };
}

function ChatSidebar() {
  const conversations = useChatStore((state) => state.conversations);
  const users = useChatStore((state) => state.users);

  const searchQuery = useChatStore((state) => state.searchQuery);
  const setSearchQuery = useChatStore((state) => state.setSearchQuery);

  const sidebarTab = useChatStore((state) => state.sidebarTab);
  const setSidebarTab = useChatStore((state) => state.setSidebarTab);

  const setActiveConversationId = useChatStore((state) => state.setActiveConversationId);

  const onlineUsers = useAuthStore((state) => state.onlineUsers);

  const { activeConversationId, isLargeScreen } = useSelectedConversation();

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();

  const conversationUsers = conversations.map((user) => mapUserForList(user, onlineUsers));
  const allUsers = users.map((user) => mapUserForList(user, onlineUsers));

  const filteredConversations = normalizedSearchQuery
    ? conversationUsers.filter((conversation) =>
        conversation.peer.name.toLowerCase().includes(normalizedSearchQuery),
      )
    : conversationUsers;

  const filteredUsers = normalizedSearchQuery
    ? allUsers.filter((user) => user.name.toLowerCase().includes(normalizedSearchQuery))
    : allUsers;

  const activeList = sidebarTab === "chats" ? filteredConversations : filteredUsers;

  return (
    <aside
      className={`w-full shrink-0 flex-col overflow-hidden border-r border-white/10 bg-[#121626] lg:w-76 ${
        !isLargeScreen && activeConversationId ? "hidden lg:flex" : "flex"
      }`}
    >
      {/* Top Brand Header */}
      <div className="flex shrink-0 items-center justify-between gap-2.5 px-4 pb-3 pt-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <AppLogo size={30} className="size-7.5 shrink-0 rounded-xl ring-1 ring-white/15" alt="" />
          <p className="truncate text-xl font-bold tracking-tight text-[#a5b4fc]">{APP_NAME}</p>
        </div>

        <UserButton
          appearance={{
            elements: {
              avatarBox: "size-8 ring-1 ring-white/20",
            },
          }}
        />
      </div>

      {/* Pill Search Input */}
      <div className="shrink-0 px-3 pb-3">
        <div className="relative flex items-center">
          <SearchIcon className="pointer-events-none absolute left-3.5 size-4 text-white/45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chats..."
            className="w-full rounded-full border border-white/10 bg-white/6 py-2 pl-9 pr-8 text-sm text-white placeholder:text-white/45 focus:border-[#a5b4fc]/50 focus:bg-white/10 focus:outline-none transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 rounded-full p-0.5 text-white/50 hover:bg-white/10 hover:text-white"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Segmented Chats / Users Switcher */}
      <div className="shrink-0 px-3 pb-2">
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/8 bg-white/4 p-1">
          <button
            type="button"
            onClick={() => setSidebarTab("chats")}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
              sidebarTab === "chats"
                ? "bg-white/12 text-white shadow-sm"
                : "text-white/55 hover:text-white/85"
            }`}
          >
            <MessageSquareIcon className="size-3.5" aria-hidden />
            Chats
          </button>

          <button
            type="button"
            onClick={() => setSidebarTab("users")}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
              sidebarTab === "users"
                ? "bg-white/12 text-white shadow-sm"
                : "text-white/55 hover:text-white/85"
            }`}
          >
            <UsersIcon className="size-3.5" aria-hidden />
            People
          </button>
        </div>
      </div>

      {/* Conversation / User List */}
      <div className="flex-1 space-y-1 overflow-x-hidden overflow-y-auto px-2 pb-3 pt-1">
        {activeList.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs text-white/50">
            {sidebarTab === "chats"
              ? "No conversations match your search."
              : "No people match your search."}
          </p>
        ) : (
          activeList.map((item) => (
            <ConversationRow
              key={item.conversationId}
              user={item}
              selected={item.conversationId === activeConversationId}
              onSelect={() => setActiveConversationId(item.conversationId)}
            />
          ))
        )}
      </div>
    </aside>
  );
}

export default ChatSidebar;
