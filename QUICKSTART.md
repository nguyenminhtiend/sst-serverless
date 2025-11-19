# ⚡ Quick Start Guide - SST v3 Live Lambda Demo

Get up and running in 5 minutes!

## 🚀 Setup (One Time)

```bash
# 1. Navigate to project
cd sst-serverless

# 2. Install dependencies
pnpm install

# 3. Verify AWS credentials (using 'sst' profile)
aws sts get-caller-identity --profile sst

# If not configured, run:
aws configure --profile sst
```

**Note:** This project uses the AWS profile `sst`. If you want to use a different profile, edit `sst.config.ts`.

## 🔥 Start Development

```bash
# Start Live Lambda Development
pnpm run dev

# Wait for: "✓ Complete" and note your API URL
# Example: https://abc123.execute-api.ap-southeast-1.amazonaws.com
```

## 🧪 Test the API

```bash
# Save your API URL
export API_URL="https://your-api-url.execute-api.ap-southeast-1.amazonaws.com"

# Test GET /hello
curl $API_URL/hello

# Test POST /calculate
curl -X POST $API_URL/calculate \
  -H "Content-Type: application/json" \
  -d '{"a": 5, "b": 3, "operation": "add"}'

# Test GET /random
curl $API_URL/random
```

## ⚡ Experience Live Reload

1. **Open** `functions/hello.ts` in your editor

2. **Find line ~37:**
   ```typescript
   const greeting = "Hello from SST v3 Live Lambda Development! 🎉";
   ```

3. **Change to:**
   ```typescript
   const greeting = "I just changed this and it updates INSTANTLY! 🚀";
   ```

4. **Save** the file (watch your terminal for rebuild message)

5. **Test again** (no waiting, no redeployment):
   ```bash
   curl $API_URL/hello
   ```

6. **See the change!** The response has your new message ⚡

## 🎯 What Just Happened?

- Your code change took ~10ms to reload
- No CloudFormation deployment
- No Lambda redeployment
- No waiting - instant feedback!

## 🐛 Try Debugging

1. **Open** `functions/hello.ts` in VS Code

2. **Set a breakpoint** by clicking left of line 26

3. **Make a request:**
   ```bash
   curl $API_URL/hello
   ```

4. **VS Code pauses** at your breakpoint - inspect variables!

## 📊 Next Steps

- Read the full [README.md](README.md) for detailed instructions
- Try modifying the `/calculate` endpoint to add new operations
- Add console.log statements and see them stream in real-time
- Create your own Lambda function

## 🛑 Stop Development

```bash
# Press Ctrl+C in the terminal running `sst dev`

# To remove all AWS resources:
pnpm run remove
```

## 💡 Tips

- Keep `sst dev` running while developing
- Console.logs appear in the terminal running `sst dev`
- TypeScript errors show up immediately
- Changes to `sst.config.ts` trigger infrastructure updates

---

**That's it! You're experiencing Live Lambda Development! 🎉**

Check [README.md](README.md) for comprehensive documentation.
