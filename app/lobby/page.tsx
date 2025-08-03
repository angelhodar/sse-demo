"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function Lobby() {
  const { user, isLoading, logout, isAuthenticated } = useLocalStorage();
  const [newRoom, setNewRoom] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      router.push("/lobby");
    } 
  }, [isAuthenticated, isLoading, router]);

  const handleJoinRoom = () => {
    const roomId = newRoom.trim();
    if (roomId) router.push(`/chat/${roomId}`);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-md mx-auto">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent mx-auto mb-4"></div>
              <p className="text-lg font-medium text-gray-700">Loading...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
              Chat Room
            </h1>
            <p className="text-gray-600 mt-2">Select a room or create a new one</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2 border border-gray-200">
              <span className="text-sm font-medium text-gray-700">
                👤 {user.username}
              </span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="rounded-xl border-2 hover:bg-red-50 hover:border-red-300 transition-all duration-200"
            >
              Logout
            </Button>
          </div>
        </div>

        {/* Main Card */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-6">
            <CardTitle className="text-2xl font-bold text-gray-800">
              Join or Create Room
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-3">
              <Input
                type="text"
                placeholder="Room name"
                value={newRoom}
                onChange={(e) => setNewRoom(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleJoinRoom();
                }}
                className="flex-1 h-12 rounded-xl border-2 border-gray-200 bg-white/50 backdrop-blur-sm px-4 py-3 text-base transition-all duration-200 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
              />
              <Button 
                onClick={handleJoinRoom} 
                disabled={!newRoom.trim()}
                className="h-12 px-8 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Join
              </Button>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Other rooms</h3>
              <div className="flex flex-wrap gap-3">
                {["general", "shitposting"].map(
                  (room) => (
                    <Button
                      key={room}
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/chat/${room}`)}
                      className="rounded-xl border-2 bg-white/50 backdrop-blur-sm hover:bg-red-50 hover:border-red-300 transition-all duration-200 px-6 py-2"
                    >
                      #{room}
                    </Button>
                  )
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
