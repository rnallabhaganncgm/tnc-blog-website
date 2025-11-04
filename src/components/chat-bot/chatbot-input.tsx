'use client'

import { useState } from 'react'
import { SendIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface ChatInputProps {
  onSend?: (message: string) => void
  placeholder?: string
}

export const ChatInput = ({
  onSend,
  placeholder = 'Ask about any coin, news, or trend...',
}: ChatInputProps) => {
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return
    onSend?.(message.trim())
    setMessage('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='relative bg-card border border-border rounded-lg px-3 py-2 flex items-center'
    >
      <Input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={placeholder}
        className='flex-1 border-0 shadow-none bg-transparent pr-9 text-xs text-secondary-text focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground'
      />
      <Button
        type='submit'
        variant='ghost'
        size='icon'
        className='absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 text-primary hover:text-foreground transition-colors'
      >
        <SendIcon className='size-4' />
      </Button>
    </form>
  )
}
