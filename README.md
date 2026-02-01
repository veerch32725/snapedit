# SnapEdit - AI-Powered Image Editor

Transform your images with natural language using AI. Simply upload an image and describe the changes you want - our AI will bring your vision to life.

![SnapEdit Demo](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=SnapEdit+Demo)

## 🚀 Live Demo

[View Live Demo](#) _(Add your Vercel deployment URL here)_

## 📋 Features

- **Natural Language Editing**: Describe changes in plain English
- **Real-time Processing**: Fast AI-powered image transformations
- **Before/After Comparison**: See your edits side-by-side
- **Download Results**: Save your edited images
- **Multiple Edit Iterations**: Keep refining your image
- **Responsive Design**: Works on desktop and mobile

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons

### AI Integration
- **Replicate API** - AI model hosting
- **Stable Diffusion XL** - Image generation model
- Alternative: OpenAI DALL-E 3 (code included)

### Deployment
- **Vercel** (recommended)
- **Alternative**: Netlify, Railway, or any Node.js host

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Replicate API key ([Get one here](https://replicate.com/account/api-tokens))

### Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd snapedit
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**

Copy the example env file:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Replicate API token:
```env
REPLICATE_API_TOKEN=your_token_here
```

4. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add your `REPLICATE_API_TOKEN` environment variable
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/snapedit)

### Alternative Deployment

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- Google Cloud Run
- AWS Amplify

## 🎯 How It Works

1. **Upload**: User uploads an image via drag-and-drop or file picker
2. **Describe**: User enters a natural language prompt describing desired changes
3. **Process**: Image and prompt are sent to the Replicate API
4. **Transform**: Stable Diffusion XL processes the image based on the prompt
5. **Display**: Edited image is shown with before/after comparison
6. **Iterate**: User can make additional edits or download the result

## 🧠 AI Models Used

### Primary: Stable Diffusion XL (via Replicate)
- **Model**: `stability-ai/sdxl`
- **Why chosen**: 
  - High-quality image generation
  - Supports img2img transformations
  - Fast inference times (~5-10 seconds)
  - Cost-effective pricing
  - Good understanding of natural language prompts

### Alternative: OpenAI DALL-E 3
- Code included in `/app/api/edit/route.ts` (commented out)
- Better natural language understanding
- Higher cost per generation
- Requires separate implementation for img2img

## 🏗️ Architecture

```
┌─────────────┐
│   Browser   │
│  (React UI) │
└──────┬──────┘
       │
       │ Upload image + prompt
       ▼
┌─────────────────┐
│   Next.js API   │
│   /api/edit     │
└──────┬──────────┘
       │
       │ Forward to Replicate
       ▼
┌─────────────────┐
│  Replicate API  │
│   (SDXL Model)  │
└──────┬──────────┘
       │
       │ Return edited image URL
       ▼
┌─────────────────┐
│   Browser       │
│ (Display result)│
└─────────────────┘
```

### Major Components

- **`app/page.tsx`**: Main application orchestrator
- **`components/ImageUpload.tsx`**: Drag-and-drop image upload
- **`components/PromptInput.tsx`**: Natural language input with examples
- **`components/ResultDisplay.tsx`**: Before/after comparison viewer
- **`app/api/edit/route.ts`**: API route for AI processing
- **`lib/utils.ts`**: Utility functions (base64 conversion, etc.)

## 🎨 Example Prompts

Try these to see what's possible:

- "Make the sky sunset colors"
- "Remove the background"
- "Change the shirt to red"
- "Add mountains in the background"
- "Make it look like a painting"
- "Add dramatic lighting"
- "Turn it into a winter scene"
- "Make it black and white"

## 📝 Technical Write-up

**AI Models Used**:
Stable Diffusion XL via Replicate API for image-to-image transformations.

**Why Chosen**:
SDXL provides excellent quality while maintaining fast inference times. Replicate's infrastructure handles scaling and reduces deployment complexity. The model's strength parameter allows fine-tuned control over transformation intensity.

**How AI is Used**:
User uploads an image (converted to base64), enters a natural language prompt, and our API forwards both to Replicate's SDXL model. The model performs img2img transformation with the prompt as guidance, returning an edited image URL which we display to the user.

**Architecture**:
Next.js full-stack app with React frontend and API routes backend. Image upload → base64 conversion → API route → Replicate API → result display. Tailwind CSS for responsive UI, TypeScript for type safety. Deployed on Vercel's edge network for global low-latency access.

## 🔧 Configuration

### Adjusting AI Parameters

Edit `app/api/edit/route.ts` to modify:

```typescript
{
  num_inference_steps: 30,  // Higher = better quality, slower
  guidance_scale: 7.5,       // Higher = stricter prompt following
  strength: 0.8,             // 0-1: How much to transform (0.8 recommended)
}
```

## 🐛 Troubleshooting

**"REPLICATE_API_TOKEN not configured"**
- Make sure you've created `.env.local` and added your token
- Restart the dev server after adding the token

**Image generation fails**
- Check your Replicate API token is valid
- Ensure you have credits in your Replicate account
- Check the browser console for detailed error messages

**Slow generation times**
- Normal processing time is 5-15 seconds
- Replicate's free tier may have slower speeds
- Consider upgrading to a paid plan for faster processing

## 📄 License

MIT License - feel free to use this for your own projects!

## 🙏 Acknowledgments

- [Replicate](https://replicate.com) for AI infrastructure
- [Stability AI](https://stability.ai) for Stable Diffusion XL
- [Vercel](https://vercel.com) for hosting
- [Lucide](https://lucide.dev) for icons

---

**Built with ❤️ for the AI Full-Stack Developer Challenge**
