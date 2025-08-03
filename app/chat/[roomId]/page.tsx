"use client";

import { useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useSSE } from "@/hooks/useSSE";
import { MessageInput } from "@/components/MessageInput";
import { Message } from "@/components/Message";
import { ChatMessage } from "@/types";

export default function ChatRoom() {
  const {
    user,
    isLoading: authLoading,
    logout,
    isAuthenticated,
  } = useLocalStorage();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const params = useParams();
  const roomId = params.roomId as string;

  // Use hooks for different concerns
  const { messages, isLoading } = useSSE(roomId);

  // Check for existing user and redirect if needed
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      // Redirect to login if no user
      router.push("/");
    }
  }, [router, isAuthenticated, authLoading]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const leaveRoom = () => {
    router.push("/lobby");
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (authLoading || isLoading) {
    return (
      <div className="w-full max-w-md mx-auto">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent mx-auto mb-4"></div>
              <p className="text-lg font-medium text-gray-700">Loading chat...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-6">
          <CardTitle className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-xl font-semibold">
                #{roomId}
              </div>
              <div className="text-gray-600">
                <span className="font-medium">👤 {user.username}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={leaveRoom}
                className="rounded-xl border-2 hover:bg-gray-50 transition-all duration-200"
              >
                ← Leave
              </Button>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="rounded-xl border-2 hover:bg-red-50 hover:border-red-300 transition-all duration-200"
              >
                Logout
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Messages Area */}
            <div className="h-[600px] overflow-y-auto border-2 border-gray-200 rounded-xl p-6 bg-gradient-to-b from-gray-50 to-white">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-12">
                  <div className="text-6xl mb-4">💬</div>
                  <p className="text-xl font-medium">No messages yet</p>
                  <p className="text-sm mt-2">Be the first to write!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages
                    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                    .map((message: ChatMessage) => (
                      <Message
                        key={message.id}
                        message={message}
                        currentUsername={user.username}
                      />
                    ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Message Input */}
            <MessageInput roomId={roomId} user={user} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
