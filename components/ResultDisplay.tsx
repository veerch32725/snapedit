'use client'

import { Download } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Button } from './ui/button'

interface ResultDisplayProps {
  originalImage: string
  editedImage: string
  prompt: string
}

export function ResultDisplay({ originalImage, editedImage, prompt }: ResultDisplayProps) {
  const [showComparison, setShowComparison] = useState(true)

  const handleDownload = async () => {
    try {
      const response = await fetch(editedImage)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `snapedit-${Date.now()}.png`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Result</h3>
          <p className="text-sm text-muted-foreground">"{prompt}"</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowComparison(!showComparison)}
          >
            {showComparison ? 'Show Result Only' : 'Show Comparison'}
          </Button>
          <Button size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
        </div>
      </div>

      {showComparison ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">BEFORE</p>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border-2 border-border bg-muted">
              <Image
                src={originalImage}
                alt="Original"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-primary">AFTER</p>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border-2 border-primary bg-muted">
              <Image
                src={editedImage}
                alt="Edited"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border-2 border-primary bg-muted">
          <Image
            src={editedImage}
            alt="Edited result"
            fill
            className="object-contain"
          />
        </div>
      )}
    </div>
  )
}
