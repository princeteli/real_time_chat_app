import { useWallpaper } from "../context/wallpaper";
import { useChatStore } from "../store/useChatStore";
import { useSelectedConversation } from "../hooks/useSelectedConversation";
import { useEffect } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import { ChatHeader } from "../components/chat/ChatHeader";
import { MessageList } from "../components/chat/MessageList";
import { ChatComposer } from "../components/chat/ChatComposer";

function ChatPage() {
  const { frameStyle } = useWallpaper();

  const getConversations = useChatStore((state) => state.getConversations);
  const getMessages = useChatStore((state) => state.getMessages);
  const getUsers = useChatStore((state) => state.getUsers);
  const subscribeToMessages = useChatStore((state) => state.subscribeToMessages);
  const unsubscribeFromMessages = useChatStore((state) => state.unsubscribeFromMessages);

  const { activeConversation, activeConversationId, isLargeScreen } = useSelectedConversation();

  useEffect(() => {
    getUsers();
    getConversations();
  }, [getConversations, getUsers]);

  useEffect(() => {
    if (!activeConversationId) return;

    getMessages(activeConversationId);
    subscribeToMessages(activeConversationId);

    // cleanup
    return () => unsubscribeFromMessages();
  }, [getMessages, activeConversationId, subscribeToMessages, unsubscribeFromMessages]);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#0c101d] text-white">
      <ChatSidebar />

      <div
        className={`relative flex-1 flex-col overflow-hidden ${
          !isLargeScreen && !activeConversationId ? "hidden lg:flex" : "flex"
        }`}
        style={frameStyle}
      >
        {/* Atmospheric scrim so wallpaper shines through while keeping text crisp */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 bg-linear-to-b from-[#0b0f1c]/70 via-[#0b0f1c]/35 to-[#0b0f1c]/80"
        />

        <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
          <ChatHeader />
          <MessageList />
          {activeConversation ? <ChatComposer /> : null}
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
