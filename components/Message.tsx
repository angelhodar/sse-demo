"use client";

import { ChatMessage } from "@/types";

interface MessageProps {
  message: ChatMessage;
  currentUsername: string;
}

export function Message({ message, currentUsername }: MessageProps) {
  const isOwnMessage = message.username === currentUsername;

  return (
    <div
      className={`flex ${
        isOwnMessage ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
          isOwnMessage
            ? "bg-gradient-to-r from-red-500 to-red-600 text-white"
            : "bg-white border-2 border-gray-200"
        }`}
      >
        <div className="text-sm opacity-75 mb-2 font-medium">
          {message.username}
        </div>
        <div className="mb-2 text-base leading-relaxed">{message.message}</div>
        <div className={`text-xs opacity-90 ${
          isOwnMessage ? 'text-red-100' : 'text-gray-500'
        }`}>
          {new Date(message.timestamp).toLocaleString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          })}
        </div>
      </div>
    </div>
  );
} 