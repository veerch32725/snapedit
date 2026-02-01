import Replicate from 'replicate'
import { NextRequest, NextResponse } from 'next/server'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

export async function POST(request: NextRequest) {
  try {
    const { image, prompt } = await request.json()

    if (!image || !prompt) {
      return NextResponse.json(
        { error: 'Missing image or prompt' },
        { status: 400 }
      )
    }

    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json(
        { error: 'REPLICATE_API_TOKEN not configured' },
        { status: 500 }
      )
    }

    console.log('Starting image edit with prompt:', prompt)

    // Using SDXL with img2img for image editing
    // Alternative model: "stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b"
    const output = await replicate.run(
      "stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
      {
        input: {
          image: image,
          prompt: prompt,
          negative_prompt: "ugly, distorted, low quality, blurry, pixelated",
          num_inference_steps: 30,
          guidance_scale: 7.5,
          strength: 0.8, // How much to transform the image (0-1)
        }
      }
    )

    console.log('Replicate output:', output)

    // Replicate returns an array of image URLs
    const imageUrl = Array.isArray(output) ? output[0] : output

    return NextResponse.json({ 
      success: true, 
      imageUrl: imageUrl 
    })

  } catch (error: any) {
    console.error('Error generating image:', error)
    return NextResponse.json(
      { 
        error: 'Failed to generate image', 
        details: error.message 
      },
      { status: 500 }
    )
  }
}

// Alternative implementation using OpenAI DALL-E 3 (uncomment to use)
/*
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { image, prompt } = await request.json()

    if (!image || !prompt) {
      return NextResponse.json(
        { error: 'Missing image or prompt' },
        { status: 400 }
      )
    }

    // DALL-E 3 doesn't support img2img, so we use edit endpoint
    // Note: This requires the image to be a PNG with transparency
    const response = await openai.images.edit({
      image: image, // Must be a PNG file
      prompt: prompt,
      n: 1,
      size: "1024x1024",
    })

    const imageUrl = response.data[0]?.url

    return NextResponse.json({ 
      success: true, 
      imageUrl: imageUrl 
    })

  } catch (error: any) {
    console.error('Error generating image:', error)
    return NextResponse.json(
      { 
        error: 'Failed to generate image', 
        details: error.message 
      },
      { status: 500 }
    )
  }
}
*/
