'use client'

import { ImageUpload } from '@/components/ImageUpload'
import { PromptInput } from '@/components/PromptInput'
import { ResultDisplay } from '@/components/ResultDisplay'
import { convertImageToBase64 } from '@/lib/utils'
import { Sparkles } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string>('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [editedImage, setEditedImage] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string>('')
  const [lastPrompt, setLastPrompt] = useState<string>('')

  const handleImageSelect = async (file: File) => {
    setUploadedFile(file)
    const base64 = await convertImageToBase64(file)
    setUploadedImage(base64)
    setEditedImage('') // Clear previous results
    setError('')
  }

  const handleClearImage = () => {
    setUploadedImage('')
    setUploadedFile(null)
    setEditedImage('')
    setError('')
    setLastPrompt('')
  }

  const handleGenerateEdit = async (prompt: string) => {
    if (!uploadedImage || !uploadedFile) {
      setError('Please upload an image first')
      return
    }

    setIsGenerating(true)
    setError('')
    setLastPrompt(prompt)

    try {
      const response = await fetch('/api/edit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: uploadedImage,
          prompt: prompt,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate edit')
      }

      if (data.imageUrl) {
        setEditedImage(data.imageUrl)
      } else {
        throw new Error('No image URL received')
      }
    } catch (err: any) {
      console.error('Error:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">SnapEdit</h1>
              <p className="text-sm text-muted-foreground">
                AI-powered image editing with natural language
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Instructions */}
          {!uploadedImage && (
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-3xl font-bold">Transform Your Images with AI</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Upload an image and describe the changes you want in plain English. 
                Our AI will bring your vision to life.
              </p>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Image Upload */}
          <ImageUpload
            onImageSelect={handleImageSelect}
            currentImage={uploadedImage}
            onClear={handleClearImage}
          />

          {/* Prompt Input */}
          {uploadedImage && !editedImage && (
            <PromptInput
              onSubmit={handleGenerateEdit}
              isLoading={isGenerating}
              disabled={isGenerating}
            />
          )}

          {/* Result Display */}
          {editedImage && uploadedImage && (
            <>
              <ResultDisplay
                originalImage={uploadedImage}
                editedImage={editedImage}
                prompt={lastPrompt}
              />
              
              {/* Edit Again */}
              <div className="border-t pt-8">
                <h3 className="text-lg font-semibold mb-4">Make Another Edit</h3>
                <PromptInput
                  onSubmit={handleGenerateEdit}
                  isLoading={isGenerating}
                  disabled={isGenerating}
                />
              </div>
            </>
          )}

          {/* Features */}
          {!uploadedImage && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="p-6 bg-card rounded-lg border">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="font-semibold mb-2">Style Transfer</h3>
                <p className="text-sm text-muted-foreground">
                  Transform your photos into paintings, sketches, or any artistic style
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg border">
                <div className="text-3xl mb-3">✨</div>
                <h3 className="font-semibold mb-2">Smart Edits</h3>
                <p className="text-sm text-muted-foreground">
                  Change colors, add objects, remove backgrounds - just describe it
                </p>
              </div>
              <div className="p-6 bg-card rounded-lg border">
                <div className="text-3xl mb-3">🌅</div>
                <h3 className="font-semibold mb-2">Scene Changes</h3>
                <p className="text-sm text-muted-foreground">
                  Modify lighting, weather, time of day, or entire environments
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-24 py-8 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Powered by Replicate & Stable Diffusion XL</p>
          <p className="mt-2">Built with Next.js, TypeScript, and Tailwind CSS</p>
        </div>
      </footer>
    </main>
  )
}
