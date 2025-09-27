# Vercel Deployment Guide for Zero Email App

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Domain Setup**: Configure your domain (newstoryschools.com) in Vercel
3. **Database**: Set up a production PostgreSQL database (recommended: Neon, PlanetScale, or Supabase)
4. **Redis**: Set up Upstash Redis for production
5. **API Keys**: Obtain necessary API keys (see environment variables section)

## Step 1: Prepare Your Environment

### Required API Keys and Services:

1. **Google OAuth** (for Gmail integration):
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select existing
   - Enable Gmail API
   - Create OAuth 2.0 credentials
   - Add authorized domains: `newstoryschools.com`, your Vercel domain
   - Add redirect URIs: `https://your-vercel-domain/api/auth/callback/google`

2. **OpenAI API Key**:
   - Go to [OpenAI Platform](https://platform.openai.com)
   - Create API key
   - Set billing limits as needed

3. **Resend API Key** (for email sending):
   - Go to [Resend](https://resend.com)
   - Create account and verify your domain (newstoryschools.com)
   - Generate API key

4. **Database** (PostgreSQL):
   - Use Neon, Supabase, or PlanetScale
   - Create database named: `zerodotemail_prod`
   - Get connection string

5. **Redis** (Upstash):
   - Go to [Upstash](https://upstash.com)
   - Create Redis database
   - Get REST URL and token

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from project root:
   ```bash
   vercel --prod
   ```

### Option B: Deploy via GitHub Integration

1. Push your code to GitHub
2. Connect repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on push

## Step 3: Configure Environment Variables in Vercel

In your Vercel project dashboard, go to Settings > Environment Variables and add:

### Required Variables:
- `VITE_PUBLIC_APP_URL` = `https://your-vercel-domain.vercel.app`
- `VITE_PUBLIC_BACKEND_URL` = `https://your-vercel-domain.vercel.app/api`
- `DATABASE_URL` = Your PostgreSQL connection string
- `BETTER_AUTH_SECRET` = `a88e2631bcae87dbef306656c88ff02a33c3310eb0b4786a08635cb8bcea6239`
- `BETTER_AUTH_URL` = `https://your-vercel-domain.vercel.app`
- `COOKIE_DOMAIN` = `newstoryschools.com` (or your Vercel domain)
- `GOOGLE_CLIENT_ID` = Your Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` = Your Google OAuth client secret
- `REDIS_URL` = Your Upstash Redis REST URL
- `REDIS_TOKEN` = Your Upstash Redis token
- `RESEND_API_KEY` = Your Resend API key
- `OPENAI_API_KEY` = Your OpenAI API key
- `OPENAI_MODEL` = `gpt-4o-mini`
- `OPENAI_MINI_MODEL` = `gpt-4o-mini`
- `AI_SYSTEM_PROMPT` = `You are Zero, an AI email assistant for New Story Schools. You help manage and organize emails efficiently.`
- `NODE_ENV` = `production`
- `EMAIL` = `jessicalee.tingley@newstoryschools.com`

### Optional Variables:
- `PERPLEXITY_API_KEY` = Your Perplexity API key
- `TWILIO_ACCOUNT_SID` = Your Twilio SID
- `TWILIO_AUTH_TOKEN` = Your Twilio auth token
- `TWILIO_PHONE_NUMBER` = Your Twilio phone number

## Step 4: Domain Configuration

1. **Add Custom Domain** in Vercel:
   - Go to Project Settings > Domains
   - Add `newstoryschools.com` or subdomain like `mail.newstoryschools.com`

2. **Update DNS Records**:
   - Add CNAME record pointing to your Vercel deployment
   - Follow Vercel's DNS instructions

## Step 5: Database Setup

1. **Run Migrations**:
   ```bash
   # After deployment, run this locally connected to production DB
   DATABASE_URL="your-production-db-url" pnpm db:push
   ```

2. **Verify Database Connection**:
   - Check Vercel function logs
   - Test database connectivity

## Step 6: Test Deployment

1. Visit your deployed app
2. Test authentication with Google
3. Test email functionality
4. Verify AI features work
5. Check all API endpoints respond correctly

## Important Notes for New Story Schools:

### Gmail Integration Setup:
1. You'll need to configure Google Workspace settings
2. Enable Gmail API for your organization
3. Set up proper OAuth consent screen
4. Configure API quotas and limits

### Security Considerations:
- Keep all API keys secure
- Use environment variables, never commit secrets
- Configure proper CORS settings
- Set up monitoring and alerts

### Performance Optimization:
- Enable Vercel Analytics
- Monitor function execution times
- Set up proper caching headers
- Consider using Vercel's Edge Functions for better performance

## Troubleshooting:

### Common Issues:
1. **Authentication Errors**: Check Google OAuth configuration
2. **Database Connection**: Verify connection string and firewall settings
3. **API Rate Limits**: Monitor usage and implement proper error handling
4. **CORS Issues**: Configure proper allowed origins

### Getting Help:
- Check Vercel function logs
- Monitor network requests in browser
- Test API endpoints directly
- Review environment variable configuration

## Post-Deployment:
1. Set up monitoring (Sentry integration available)
2. Configure backup strategies for database
3. Set up staging environment for testing
4. Document any custom configurations for your team