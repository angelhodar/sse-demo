import { useEffect, useState } from 'react'
import { ChatMessage } from '@/types'

export function useSSE(channelId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const eventSource = new EventSource(`/api/sse?channel=${channelId}`)

    eventSource.onmessage = (event) => {
      setIsLoading(false)

      const data = JSON.parse(event.data)
      
      if (data.type === "history") {
        setMessages(data.messages)
        return
      }
      
      if (data.username && data.message && data.type !== "heartbeat") {
        setMessages(prev => [...prev, data].slice(-50))
      }
    }

    eventSource.onerror = (error) => {
      console.error(`SSE error for channel ${channelId}:`, error)
      setIsLoading(false)
    }

    return () => {
      if (eventSource) {
        eventSource.close()
      }
    }
  }, [channelId])

  return { messages, isLoading }
} 