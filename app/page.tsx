'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return 'Hello! Nice to meet you. What would you like to talk about?'
    } else if (lowerMessage.includes('how are you')) {
      return 'I\'m doing great, thank you for asking! How can I assist you today?'
    } else if (lowerMessage.includes('name')) {
      return 'I\'m an AI chatbot assistant, created to help answer your questions and have conversations with you.'
    } else if (lowerMessage.includes('help')) {
      return 'I\'m here to help! You can ask me questions, have a conversation, or just chat. What would you like to know?'
    } else if (lowerMessage.includes('weather')) {
      return 'I don\'t have access to real-time weather data, but I\'d recommend checking a weather website or app for the most accurate forecast!'
    } else if (lowerMessage.includes('time')) {
      return `The current time is ${new Date().toLocaleTimeString()}.`
    } else if (lowerMessage.includes('joke')) {
      const jokes = [
        'Why did the programmer quit his job? Because he didn\'t get arrays!',
        'Why do programmers prefer dark mode? Because light attracts bugs!',
        'What\'s a computer\'s favorite snack? Microchips!'
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return 'Goodbye! It was nice chatting with you. Come back anytime!'
    } else if (lowerMessage.includes('thank')) {
      return 'You\'re welcome! Happy to help!'
    } else {
      const responses = [
        'That\'s interesting! Tell me more.',
        'I see what you mean. Would you like to elaborate?',
        'That\'s a great point! What else would you like to discuss?',
        'Interesting perspective! How else can I help you?',
        'I understand. Is there anything specific you\'d like to know?'
      ]
      return responses[Math.floor(Math.random() * responses.length)]
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const botResponse = getBotResponse(input)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.avatar}>🤖</div>
          <div className={styles.headerText}>
            <h1>AI Chatbot</h1>
            <p>Online</p>
          </div>
        </div>

        <div className={styles.messagesContainer}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${styles.message} ${
                message.sender === 'user' ? styles.userMessage : styles.botMessage
              }`}
            >
              <div className={styles.messageContent}>
                <p>{message.text}</p>
                <span className={styles.timestamp}>
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.message} ${styles.botMessage}`}>
              <div className={styles.messageContent}>
                <div className={styles.typing}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className={styles.input}
          />
          <button onClick={handleSend} className={styles.sendButton}>
            Send
          </button>
        </div>
      </div>
    </main>
  )
}
