import { useState, useEffect } from 'react'
import { User } from '@/types'

export function useLocalStorage() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("chatUser")
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
      } catch (error) {
        console.error("Failed to parse user data from localStorage:", error)
        localStorage.removeItem("chatUser")
      }
    }
    setIsLoading(false)
  }, [])

  const saveUser = (username: string) => {
    const userData = { username }
    setUser(userData)
    localStorage.setItem("chatUser", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("chatUser")
  }

  return {
    user,
    isLoading,
    saveUser,
    logout,
    isAuthenticated: !!user
  }
} 