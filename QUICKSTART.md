# 🚀 Quick Start Guide

Your API key is already configured! Follow these steps to get SnapEdit running:

## Option 1: Automated Setup (Recommended)

```bash
cd snapedit
chmod +x setup.sh
./setup.sh
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Option 2: Manual Setup

```bash
cd snapedit

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## ✅ Your API Key is Already Configured

The `.env.local` file has been created with your Replicate API token:
```
REPLICATE_API_TOKEN=r8_WjcXW4jxYlZm6vQhoxnqGKblrjdSX2Q0zjM2M
```

## 🎯 Test the App

1. **Upload an image** - Drag and drop or click to select
2. **Enter a prompt** - Try "Make the sky sunset colors"
3. **Click Generate** - Wait 5-15 seconds for AI processing
4. **View results** - See before/after comparison
5. **Download** - Save your edited image

## 📝 Example Prompts to Try

- "Make the sky sunset colors"
- "Remove the background"
- "Change the shirt to red"
- "Add mountains in the background"
- "Make it look like a painting"
- "Add dramatic lighting"

## 🚀 Deploy to Production

When you're ready to deploy:

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# 2. Deploy to Vercel
# - Go to vercel.com
# - Import your GitHub repo
# - Add environment variable: REPLICATE_API_TOKEN
# - Deploy!
```

## 🆘 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
npx kill-port 3000
npm run dev
```

**Dependencies not installing?**
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**API calls failing?**
- Check that your Replicate account has credits
- Verify the API token is correct in `.env.local`
- Restart the dev server after changing `.env.local`

## 📊 Monitor Usage

Check your Replicate usage at:
https://replicate.com/account/billing

Each image generation costs approximately $0.003

## 🎉 You're All Set!

The app is fully configured and ready to use. Just run `npm run dev` and start editing images with AI!

---

**Need help?** Check README.md for full documentation.
