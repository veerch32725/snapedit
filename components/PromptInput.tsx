'use client'

import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Button } from './ui/button'

interface PromptInputProps {
  onSubmit: (prompt: string) => void
  isLoading?: boolean
  disabled?: boolean
}

const EXAMPLE_PROMPTS = [
  "Make the sky sunset colors",
  "Remove the background",
  "Add mountains in the background",
  "Change the shirt to red",
  "Make it look like a painting",
  "Add dramatic lighting",
]

export function PromptInput({ onSubmit, isLoading, disabled }: PromptInputProps) {
  const [prompt, setPrompt] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim() && !disabled) {
      onSubmit(prompt.trim())
    }
  }

  const handleExampleClick = (example: string) => {
    setPrompt(example)
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to change... (e.g., 'Make the sky sunset colors')"
            disabled={disabled}
            className="w-full min-h-[100px] px-4 py-3 rounded-lg border-2 border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed resize-none"
          />
          <Sparkles className="absolute top-3 right-3 h-5 w-5 text-muted-foreground" />
        </div>
        
        <Button
          type="submit"
          disabled={!prompt.trim() || disabled || isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <>
              <span className="mr-2">Generating...</span>
              <span className="inline-block animate-spin">⚙️</span>
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Edit
            </>
          )}
        </Button>
      </form>

      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              disabled={disabled}
              className="px-3 py-1.5 text-xs rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
