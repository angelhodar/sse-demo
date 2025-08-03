import { createRedis } from "@/lib/redis";
import { ChatMessage } from "@/types";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  console.log("SSE endpoint called");

  // Get channel ID from URL parameters
  const { searchParams } = new URL(request.url);
  const channelId = searchParams.get("channel") || "default";

  console.log(`Connecting to channel: ${channelId}`);

  const redis = createRedis();
  const subscriber = redis.subscribe(`sse-channel-${channelId}`);

  let heartbeatInterval: NodeJS.Timeout | null = null;
  let isControllerClosed = false;

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();

      const sendMessage = (data: object) => {
        if (!isControllerClosed) {
          try {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
            );
          } catch (error) {
            console.log("Controller is closed, cannot send message");
            isControllerClosed = true;
          }
        }
      };

      sendMessage({
        type: "connected",
        timestamp: new Date().toISOString(),
      });

      const messageHandler = (message: object) => {
        console.log(
          `Received message from Redis channel ${channelId}:`,
          message
        );
        const messageData =
          typeof message === "string" ? JSON.parse(message) : message;

        // Extract the actual message data from the Redis message structure
        const actualMessage = messageData.message || messageData;
        sendMessage(actualMessage);
      };

      subscriber.on("message", messageHandler);

      console.log(`Successfully subscribed to sse-channel-${channelId}`);

      console.log(`Getting history for channel: ${channelId}`);
      const messages = await redis.lrange<ChatMessage[]>(
        `sse-messages-history-${channelId}`,
        0,
        9
      );

      if (messages.length > 0) {
        sendMessage({
          type: "history",
          messages: messages,
          timestamp: new Date().toISOString(),
        });
      }

      heartbeatInterval = setInterval(() => {
        if (!isControllerClosed) {
          sendMessage({
            type: "heartbeat",
            timestamp: new Date().toISOString(),
          });
        } else {
          if (heartbeatInterval) clearInterval(heartbeatInterval);
        }
      }, 25000); // Send heartbeat every 25 seconds
    },
    cancel() {
      console.log(`SSE stream cancelled by client for channel ${channelId}`);
      isControllerClosed = true;
      subscriber.unsubscribe([`sse-channel-${channelId}`]);
      if (heartbeatInterval) clearInterval(heartbeatInterval);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
