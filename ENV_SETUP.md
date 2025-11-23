# Environment Variables Setup

## Setting Up Your Anthropic API Key

### Step 1: Get Your API Key
1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Generate a new API key
5. Copy the key (it starts with `sk-ant-`)

### Step 2: Create .env File
Create a file named `.env` in the root of your project (same level as `package.json`):

```env
VITE_ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
```

**Important Notes:**
- The `.env` file is already listed in `.gitignore` so it won't be committed to git
- Replace `sk-ant-your-actual-api-key-here` with your actual API key
- The `VITE_` prefix is required for Vite to expose the variable to the client

### Step 3: Restart Development Server
After creating the `.env` file, restart your development server:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### Step 4: Verify Setup
The app will display a warning in the header if the API key is not configured.

## Alternative: Manual API Key Input

If you prefer not to use environment variables, the app also allows you to:
1. Click on the settings icon in the header
2. Enter your API key directly in the modal
3. The key will be stored in your browser's localStorage

## Security Best Practices

⚠️ **Important Security Notes:**
- Never commit your `.env` file to git
- Never share your API key publicly
- For production apps, use backend API routes instead of client-side API calls
- The current implementation is for development/demo purposes

## API Key Permissions Required

The app uses the following Anthropic API features:
- **Model**: Claude 3.5 Sonnet
- **Max Tokens**: 2000
- **Use Case**: Generating personalized clinical reports

## Cost Estimation

Each clinical report generation costs approximately:
- **Input tokens**: ~1,000-1,500 tokens (biomarker data + prompt)
- **Output tokens**: ~1,500-2,000 tokens (detailed report)
- **Estimated cost per report**: $0.01 - $0.02 USD

Visit [Anthropic Pricing](https://www.anthropic.com/pricing) for current rates.


