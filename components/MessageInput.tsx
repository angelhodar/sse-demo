"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSendMessage } from "@/hooks/useSendMessage";
import { User } from "@/types";

interface MessageInputProps {
  roomId: string;
  user: User;
}

export function MessageInput({ roomId, user }: MessageInputProps) {
  const [newMessage, setNewMessage] = useState("");
  const sendMessageMutation = useSendMessage();

  const sendMessage = async () => {
    if (!newMessage.trim() || !user || !roomId) return;

    sendMessageMutation.mutate(
      {
        roomId,
        username: user.username,
        message: newMessage.trim(),
      },
      {
        onSuccess: () => {
          setNewMessage("");
        },
      }
    );
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex gap-3">
      <Input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Type your message..."
        className="flex-1 h-12 border-2 border-gray-200 rounded-xl bg-white/50 backdrop-blur-sm transition-all duration-200 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 text-base"
        disabled={sendMessageMutation.isPending}
      />
      <Button
        onClick={sendMessage}
        disabled={!newMessage.trim() || sendMessageMutation.isPending}
        className="px-8 h-auto rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
      >
        {sendMessageMutation.isPending ? (
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            <span>Sending...</span>
          </div>
        ) : (
          "Send"
        )}
      </Button>
    </div>
  );
} 