import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useChats() {
  return useQuery({
    queryKey: [api.inbox.chats.path],
    queryFn: async () => {
      const res = await fetch(api.inbox.chats.path);
      if (!res.ok) throw new Error("Failed to fetch chats");
      return api.inbox.chats.responses[200].parse(await res.json());
    },
  });
}

export function useMessages(chatId: number | null) {
  return useQuery({
    queryKey: [api.inbox.messages.path, chatId],
    queryFn: async () => {
      if (!chatId) return [];
      const url = buildUrl(api.inbox.messages.path, { id: chatId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch messages");
      return api.inbox.messages.responses[200].parse(await res.json());
    },
    enabled: !!chatId,
  });
}
