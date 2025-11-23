# Getting Your Anthropic API Key

This guide walks you through obtaining an Anthropic API key for generating clinical reports.

## 🔑 Step-by-Step Guide

### Step 1: Create an Anthropic Account

1. Visit: **https://console.anthropic.com/**
2. Click "Sign Up" or "Get Started"
3. Sign up using:
   - Email and password, OR
   - Google account, OR
   - GitHub account

### Step 2: Verify Your Email

1. Check your email inbox
2. Click the verification link from Anthropic
3. Complete email verification

### Step 3: Add Payment Method

⚠️ **Important**: Anthropic requires a payment method even for initial free credits.

1. Go to: **https://console.anthropic.com/settings/billing**
2. Click "Add Payment Method"
3. Enter your credit card information
4. Anthropic typically provides:
   - $5 free credits for new accounts
   - Pay-as-you-go pricing after that

### Step 4: Generate API Key

1. Navigate to: **https://console.anthropic.com/settings/keys**
2. Click "Create Key" or "+ Create API Key"
3. Give your key a name (e.g., "BioChron Development")
4. Click "Create"
5. **IMPORTANT**: Copy the key immediately!
   - It starts with `sk-ant-`
   - You won't be able to see it again
   - Example format: `sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Step 5: Secure Your API Key

1. Never share your API key publicly
2. Never commit it to Git
3. Store it in the backend `.env` file only
4. Keep a backup copy in a secure location (password manager)

### Step 6: Configure Your Project

Create a `.env` file in the `backend` folder:

```env
ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

Replace `sk-ant-api03-your-actual-key-here` with your actual API key.

### Step 7: Test Your Key

Start the backend server:

```bash
cd backend
python app.py
```

Make a test request or use the frontend to generate a report. If it works, you're all set!

## 💰 Pricing Information

### Current Pricing (as of January 2024)

**Claude 3.5 Sonnet** (what BioChron uses):
- **Input**: $3 per million tokens
- **Output**: $15 per million tokens

### Cost Per Report

Each clinical report typically uses:
- **Input tokens**: ~1,000-1,500 (biomarker data + prompt)
- **Output tokens**: ~2,000-3,000 (detailed report)
- **Cost per report**: $0.02-$0.03

### Budget Examples

| Usage | Cost |
|-------|------|
| 10 reports (testing) | $0.20-0.30 |
| 100 reports (light use) | $2-3 |
| 1,000 reports (moderate) | $20-30 |
| 10,000 reports (heavy) | $200-300 |

### Free Tier

- New accounts get ~$5 in free credits
- Enough for approximately 150-250 reports
- Perfect for development and testing

## 🔒 Security Best Practices

### DO ✅

- Store API key in `.env` file
- Add `.env` to `.gitignore` (already done)
- Use environment variables
- Rotate keys periodically
- Monitor usage in console

### DON'T ❌

- Commit API keys to Git
- Share keys publicly
- Hardcode keys in source code
- Use same key for multiple projects
- Expose keys to frontend JavaScript

## 📊 Monitoring Usage

### Check Your Usage

1. Go to: **https://console.anthropic.com/settings/usage**
2. View:
   - Total API calls
   - Tokens used
   - Current spend
   - Estimated costs

### Set Up Billing Alerts

1. Go to: **https://console.anthropic.com/settings/billing**
2. Set spending limits
3. Enable email notifications

## 🐛 Troubleshooting

### Error: "Invalid API Key"

**Solutions**:
1. Verify key starts with `sk-ant-`
2. Check for extra spaces or newlines
3. Ensure `.env` file is in `backend/` folder
4. Restart backend server after creating `.env`

### Error: "Authentication error"

**Solutions**:
1. Verify account has payment method
2. Check if free credits are exhausted
3. Confirm API key is active in console
4. Try generating a new API key

### Error: "Rate limit exceeded"

**Solutions**:
1. You've hit the rate limit (usually 50 requests/minute)
2. Wait a minute and try again
3. Consider implementing request queuing
4. Contact Anthropic for higher limits

### Error: "Insufficient credits"

**Solutions**:
1. Add more credits in billing settings
2. Add a payment method
3. Check usage dashboard

## 🔄 Key Rotation

For security, rotate your API keys periodically:

1. Generate new API key in console
2. Update `.env` file with new key
3. Restart backend server
4. Delete old key from console
5. Test that everything works

## 📝 Environment File Template

Create `backend/.env` with:

```env
# Anthropic API Configuration
# Get your key from: https://console.anthropic.com/settings/keys
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Optional: Model configuration
# ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
# ANTHROPIC_MAX_TOKENS=3000
```

## 🆘 Getting Help

### Anthropic Support

- **Documentation**: https://docs.anthropic.com/
- **Support**: https://console.anthropic.com/settings/support
- **Status**: https://status.anthropic.com/
- **Discord**: https://discord.gg/anthropic

### Common Questions

**Q: Do I need a paid account?**  
A: You need a payment method, but new accounts get $5 free credits.

**Q: Can I use Claude 3 Opus instead of Sonnet?**  
A: Yes, but it's more expensive. Edit `backend/app.py` line ~242.

**Q: What if I run out of credits?**  
A: Add payment method or purchase more credits in billing settings.

**Q: Is there a free tier forever?**  
A: No, but costs are pay-as-you-go. Only pay for what you use.

**Q: Can I test without an API key?**  
A: No, the report generation requires Anthropic API. But predictions work without it!

## 🎯 Quick Setup Checklist

- [ ] Create Anthropic account
- [ ] Verify email
- [ ] Add payment method
- [ ] Generate API key
- [ ] Copy API key (starts with `sk-ant-`)
- [ ] Create `backend/.env` file
- [ ] Add `ANTHROPIC_API_KEY=your-key` to `.env`
- [ ] Restart backend server
- [ ] Test report generation
- [ ] Monitor usage in console

## 💡 Pro Tips

1. **Development vs Production**: Use separate API keys for different environments

2. **Cost Control**: Set spending limits in billing settings

3. **Testing**: Use the $5 free credits for development, then upgrade

4. **Monitoring**: Check usage dashboard regularly

5. **Optimization**: Cache reports if users request same analysis multiple times

---

**Ready?** Follow the steps above, then return to [START_HERE.md](./START_HERE.md) to complete your setup!

