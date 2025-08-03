import { createRedis } from "@/lib/redis"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  console.log("Webhook endpoint called")

  try {
    const body = await request.json()

    // Get channel ID from URL parameters
    const { searchParams } = new URL(request.url);
    const channelId = searchParams.get("channel") || "default";
    
    console.log(`Publishing to channel: ${channelId}`);

    const messageData = {
      ...body,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    }

    console.log("Publishing message to Redis:", messageData)

    const redis = createRedis()

    await redis.publish(`sse-channel-${channelId}`, JSON.stringify(messageData))

    // Store message in channel-specific history
    await redis.lpush(`sse-messages-history-${channelId}`, JSON.stringify(messageData))
    await redis.ltrim(`sse-messages-history-${channelId}`, 0, 99)

    return NextResponse.json({ success: true, channelId })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json(
      {
        error: "Failed to publish message",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
