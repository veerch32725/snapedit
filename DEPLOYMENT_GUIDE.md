# Deployment Guide

This guide walks you through deploying SnapEdit to production.

## Quick Deploy to Vercel (5 minutes)

### Prerequisites
- GitHub account
- Vercel account (free tier works)
- Replicate API token

### Steps

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables**
   - In Vercel project settings → Environment Variables
   - Add: `REPLICATE_API_TOKEN` = `your_token_here`
   - Add for: Production, Preview, and Development

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete
   - Your app is live! 🎉

## Alternative: Deploy to Netlify

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build the project**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod
```

4. **Set environment variables**
```bash
netlify env:set REPLICATE_API_TOKEN your_token_here
```

## Alternative: Deploy to Railway

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Login and init**
```bash
railway login
railway init
```

3. **Add environment variables**
```bash
railway variables set REPLICATE_API_TOKEN=your_token_here
```

4. **Deploy**
```bash
railway up
```

## Post-Deployment Checklist

- [ ] Test image upload functionality
- [ ] Test AI generation with example prompts
- [ ] Verify before/after comparison works
- [ ] Test download functionality
- [ ] Check mobile responsiveness
- [ ] Monitor Replicate API usage/costs
- [ ] Set up error monitoring (optional: Sentry)

## Environment Variables

Required:
- `REPLICATE_API_TOKEN` - Your Replicate API token

## Cost Considerations

**Replicate Pricing** (as of 2024):
- ~$0.003 per image generation
- Free tier: $5 credit
- Paid tier: Pay-as-you-go

**Vercel Pricing**:
- Free tier: 100GB bandwidth, unlimited deployments
- Pro: $20/month for more bandwidth

**Estimated Monthly Cost for 1000 users**:
- Assuming 5 edits per user
- 5000 generations × $0.003 = $15
- Vercel Free tier likely sufficient
- **Total: ~$15/month**

## Performance Optimization

1. **Edge Functions**: Vercel automatically deploys API routes to edge
2. **Image Optimization**: Next.js Image component handles optimization
3. **Caching**: Replicate results are cached via CDN URLs

## Monitoring

**Check these after deployment**:

1. **Vercel Analytics** (built-in)
   - Page views
   - Response times
   - Error rates

2. **Replicate Dashboard**
   - API usage
   - Cost tracking
   - Error logs

## Troubleshooting

**Build fails on Vercel**:
- Check Node.js version (should be 18+)
- Verify all dependencies are in package.json
- Check build logs for specific errors

**API calls fail in production**:
- Verify REPLICATE_API_TOKEN is set correctly
- Check Replicate account has credits
- Check API route logs in Vercel dashboard

**Images not loading**:
- Check `next.config.js` has correct image domains
- Verify Replicate is returning valid URLs
- Check browser console for CORS errors

## Updating the Deployment

```bash
git add .
git commit -m "Your update message"
git push
```

Vercel automatically deploys on push to main branch.

## Custom Domain (Optional)

1. Go to Vercel project settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate auto-provisioned

## Scaling Considerations

For high traffic:
- Consider Vercel Pro for more bandwidth
- Monitor Replicate costs (can add rate limiting)
- Consider caching similar prompts
- Add user authentication to prevent abuse

---

**Ready to deploy?** Follow the Quick Deploy guide above!
