# Security & Environment Variables

## 🔒 Important Security Notes

### API Keys

**NEVER commit your `.env` file to version control!**

The `.gitignore` file has been configured to exclude:
- `.env`
- `.env.local`
- `.env.development.local`
- `.env.test.local`
- `.env.production.local`

### Setting Up Environment Variables

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Add your API keys:**
   Edit `.env` and replace `your_api_key_here` with your actual Google Maps API key

3. **Restart your dev server:**
   ```bash
   npm start
   ```

### Environment Variable Naming

React requires environment variables to be prefixed with `REACT_APP_`:

```bash
# ✅ Correct
REACT_APP_GOOGLE_MAPS_API_KEY=your_key

# ❌ Wrong (won't work in React)
GOOGLE_MAPS_API_KEY=your_key
```

### Getting a Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable "Maps JavaScript API"
4. Go to Credentials → Create Credentials → API Key
5. Copy the API key
6. **Important**: Restrict your API key:
   - Add HTTP referrer restrictions (your domain)
   - Limit to Maps JavaScript API only

### Production Deployment

When deploying to production:

- **Vercel**: Add environment variables in Project Settings → Environment Variables
- **Netlify**: Add in Site Settings → Build & Deploy → Environment
- **Other platforms**: Consult their documentation for environment variables

**Never expose API keys in:**
- Git commits
- Client-side code (hardcoded)
- Screenshots
- Documentation
- Public repositories

---

## ✅ Current Setup

- `.env` file is gitignored ✅
- API key loaded from environment variable ✅
- Error handling if key is missing ✅
- `.env.example` provided for reference ✅

Your API key is now secure! 🔒
