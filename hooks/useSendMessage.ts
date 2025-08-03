import { useMutation } from '@tanstack/react-query'

interface SendMessageParams {
  roomId: string
  username: string
  message: string
}

async function sendMessage({ roomId, username, message }: SendMessageParams) {
  const response = await fetch(`/api/webhook?channel=${roomId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username,
      message,
    }),
  })
  
  if (!response.ok) {
    throw new Error('Failed to send message')
  }
  
  return response.json()
}

export function useSendMessage() {
  return useMutation({
    mutationFn: sendMessage,
    onError: (error) => {
      console.error('Failed to send message:', error)
    },
  })
} 