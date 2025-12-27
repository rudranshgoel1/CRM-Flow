import { Layout } from "@/components/layout";
import { useChats, useMessages } from "@/hooks/use-inbox";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, Smile, MoreVertical, Phone, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { type Chat } from "@shared/schema";

export default function Inbox() {
  const { data: chats, isLoading: chatsLoading } = useChats();
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);

  const selectedChat = chats?.find(c => c.id === selectedChatId);

  return (
    <Layout>
      <div className="flex h-[calc(100vh-4rem)] lg:h-screen">
        {/* Chat List */}
        <div className="w-full lg:w-80 border-r border-slate-200 bg-white flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <h2 className="text-xl font-bold mb-4">Inbox</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search messages..." className="pl-9 bg-slate-50 border-transparent focus:bg-white transition-colors" />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {chatsLoading ? (
              <div className="p-4 text-center text-slate-500">Loading chats...</div>
            ) : (
              chats?.map((chat) => (
                <div 
                  key={chat.id}
                  onClick={() => setSelectedChatId(chat.id)}
                  className={cn(
                    "p-4 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors flex gap-3",
                    selectedChatId === chat.id && "bg-primary/5 border-primary/20"
                  )}
                >
                  <Avatar>
                    <AvatarFallback>{chat.contactName.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={cn("font-medium truncate", selectedChatId === chat.id ? "text-primary" : "text-slate-900")}>
                        {chat.contactName}
                      </h3>
                      {chat.updatedAt && (
                        <span className="text-xs text-slate-400 whitespace-nowrap ml-2">
                          {format(new Date(chat.updatedAt), 'HH:mm')}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 truncate">
                      {chat.lastMessage || "No messages yet"}
                    </p>
                  </div>
                  {chat.unreadCount ? (
                    <div className="flex items-center">
                      <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center">
                        {chat.unreadCount}
                      </span>
                    </div>
                  ) : null}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        {selectedChat ? (
          <div className="flex-1 flex flex-col bg-slate-50 relative hidden lg:flex">
            {/* Header */}
            <div className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shadow-sm z-10">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{selectedChat.contactName.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-slate-900">{selectedChat.contactName}</h3>
                  <span className="text-xs text-green-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Online
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Phone className="w-4 h-4 text-slate-400" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="w-4 h-4 text-slate-400" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4 text-slate-400" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <MessageList chatId={selectedChat.id} />

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-200">
              <div className="flex items-end gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
                  <Smile className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
                  <Paperclip className="w-5 h-5" />
                </Button>
                <textarea 
                  className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 py-2.5 text-sm"
                  placeholder="Type a message..."
                  rows={1}
                />
                <Button size="icon" className="bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/25">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 hidden lg:flex items-center justify-center bg-slate-50 flex-col text-slate-400">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <MessageSquareIcon className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">Select a conversation</h3>
            <p className="max-w-xs text-center text-sm">Choose a contact from the list to start messaging or view history.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

function MessageList({ chatId }: { chatId: number }) {
  const { data: messages, isLoading } = useMessages(chatId);

  if (isLoading) return <div className="flex-1 flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-fixed">
      {messages?.map((msg) => {
        const isUser = msg.sender === 'user';
        return (
          <div key={msg.id} className={cn("flex", isUser ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[70%] rounded-2xl px-4 py-2 shadow-sm text-sm relative group",
              isUser 
                ? "bg-green-100 text-green-900 rounded-tr-none" 
                : "bg-white text-slate-900 rounded-tl-none"
            )}>
              {msg.content}
              <span className={cn(
                "text-[10px] block mt-1 text-right opacity-70",
                isUser ? "text-green-800" : "text-slate-400"
              )}>
                {msg.timestamp ? format(new Date(msg.timestamp), 'HH:mm') : ''}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MessageSquareIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  );
}
