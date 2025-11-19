# 🚀 Complete Setup Guide - SST v3 Live Lambda Demo

This guide will help you set up everything needed to run this SST v3 Live Lambda Development demo.

## 📋 Table of Contents

- [Prerequisites Installation](#prerequisites-installation)
- [AWS Configuration](#aws-configuration)
- [Project Setup](#project-setup)
- [Running the Demo](#running-the-demo)
- [Verification](#verification)
- [Troubleshooting](#troubleshooting)

## Prerequisites Installation

### 1. Node.js 22+

**Check if you have Node.js 22:**
```bash
node --version
```

**If not installed or version is < 22:**

**Option A: Using NVM (Recommended)**
```bash
# Install NVM (if not installed)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Restart your terminal, then:
nvm install 22
nvm use 22
nvm alias default 22
```

**Option B: Direct Download**
- Visit https://nodejs.org/
- Download Node.js 22 LTS
- Run the installer

**Verify:**
```bash
node --version  # Should show v22.x.x
```

### 2. pnpm v10+

**Check if you have pnpm 10:**
```bash
pnpm --version
```

**If not installed or version is < 10:**

```bash
# Install/upgrade pnpm globally
npm install -g pnpm@10

# OR using corepack (built into Node.js 16+)
corepack enable
corepack prepare pnpm@10 --activate
```

**Verify:**
```bash
pnpm --version  # Should show 10.x.x
```

### 3. AWS CLI (Optional but Recommended)

**Check if installed:**
```bash
aws --version
```

**If not installed:**

**macOS:**
```bash
brew install awscli
```

**Linux:**
```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

**Windows:**
- Download from: https://aws.amazon.com/cli/
- Run the installer

**Verify:**
```bash
aws --version
```

## AWS Configuration

This project is configured to use the AWS profile named **`sst`**.

### Configure the `sst` Profile (Recommended)

```bash
aws configure --profile sst
```

You'll be prompted for:
- **AWS Access Key ID**: Your access key
- **AWS Secret Access Key**: Your secret key
- **Default region name**: e.g., `ap-southeast-1`
- **Default output format**: `json`

### Alternative Methods

**Method 2: Use Environment Variables**

Add to your `~/.bashrc`, `~/.zshrc`, or equivalent:

```bash
export AWS_PROFILE=sst
```

Then reload:
```bash
source ~/.bashrc  # or ~/.zshrc
```

**Method 3: Use a Different Profile**

To use a different profile, edit `sst.config.ts`:

```typescript
providers: {
  aws: {
    profile: "your-profile-name", // Change from "sst"
    region: "ap-southeast-1",
  },
},
```

**Method 4: AWS SSO**

If your organization uses AWS SSO:

```bash
aws configure sso --profile sst
```

Follow the prompts to complete SSO setup.

### Getting AWS Credentials

If you don't have AWS credentials:

1. Log in to [AWS Console](https://console.aws.amazon.com/)
2. Go to **IAM** → **Users** → **Your Username**
3. Click **Security credentials** tab
4. Click **Create access key**
5. Choose **CLI** usage
6. Download or copy the credentials

**⚠️ Important:** Keep your credentials secure! Never commit them to version control.

### Verify AWS Access

```bash
aws sts get-caller-identity --profile sst
```

Expected output:
```json
{
    "UserId": "AIDAXXXXXXXXXXXXXXXXX",
    "Account": "123456789012",
    "Arn": "arn:aws:iam::123456789012:user/your-username"
}
```

**Note:** If the profile is set correctly in `sst.config.ts`, SST will automatically use it when you run `sst dev`.

## Project Setup

### 1. Navigate to Project Directory

```bash
cd sst-v3-live-lambda-demo
```

### 2. Install Dependencies

```bash
pnpm install
```

This will install:
- `sst` (v3.3.29+) - The SST framework
- `typescript` (v5.6.3+) - TypeScript compiler
- `@types/aws-lambda` - Lambda type definitions
- `@types/node` - Node.js type definitions
- `aws-lambda` - Lambda runtime

**Expected output:**
```
Packages: +XXX
+++++++++++++++++++++++++++
Progress: resolved XXX, reused XXX, downloaded XXX, added XXX, done

dependencies:
+ aws-lambda 1.0.7

devDependencies:
+ @types/aws-lambda 8.10.145
+ @types/node 22.9.0
+ sst 3.3.29
+ typescript 5.6.3

Done in Xs
```

### 3. Verify TypeScript

```bash
pnpm run typecheck
```

Should complete with no errors.

### 4. Verify SST Installation

```bash
pnpm sst version
```

Expected output:
```
3.3.29 (or higher)
```

## Running the Demo

### 1. Start SST Dev Mode

```bash
pnpm run dev
```

**What happens:**

```
SST v3.3.29

✓ Initialized SST
✓ Connected to AWS
✓ Building infrastructure...
✓ Deploying...
✓ Complete

Api: https://abc123xyz.execute-api.ap-southeast-1.amazonaws.com

Watching for changes...
```

**First run:** Takes ~30-60 seconds to deploy infrastructure
**Subsequent runs:** Much faster (~10-20 seconds)

### 2. Save the API URL

From the output above, copy the API URL:

```bash
export API_URL="https://your-api-id.execute-api.us-east-1.amazonaws.com"
```

Or it will be automatically picked up by the test scripts.

## Verification

### Quick Test

```bash
curl $API_URL/hello
```

**Expected response:**
```json
{
  "message": "Hello from SST v3 Live Lambda Development! 🎉",
  "timestamp": "2025-11-18T...",
  "executionMode": "LOCAL (Live Lambda)",
  "isLocal": true,
  ...
}
```

### Comprehensive Test Suite

Run the full test suite:

```bash
pnpm run test
```

This runs `test-api.sh` which tests:
- ✅ GET /hello
- ✅ POST /calculate (add, multiply, divide, power)
- ✅ Error handling (division by zero)
- ✅ GET /random

### Individual Tests

```bash
# Test hello endpoint
pnpm run test:hello

# Test calculate endpoint
pnpm run test:calculate

# Test random endpoint
pnpm run test:random
```

### Live Reload Test

**This is the most important test!**

1. Keep `sst dev` running in one terminal

2. In another terminal:
   ```bash
   curl $API_URL/hello
   ```
   Note the message.

3. Open `functions/hello.ts` and change line ~37:
   ```typescript
   const greeting = "I CHANGED THIS WITHOUT REDEPLOYING! 🚀";
   ```

4. Save the file

5. Watch the terminal running `sst dev` for:
   ```
   ✓ Rebuilt functions/hello.ts (~10ms)
   ```

6. Immediately run:
   ```bash
   curl $API_URL/hello
   ```

7. **Result:** Your change appears instantly! ⚡

## Troubleshooting

### "Command not found: sst"

**Solution:**
```bash
# Make sure dependencies are installed
pnpm install

# Try running with pnpm
pnpm sst version
```

### "AWS credentials not found"

**Solution:**
```bash
# Verify credentials are set
aws sts get-caller-identity

# If this fails, reconfigure:
aws configure
```

### "Region is not enabled"

**Solution:**

Some AWS regions require opt-in. Either:

1. Enable the region in AWS Console → Account → AWS Regions
2. Or change region in `sst.config.ts`:
   ```typescript
   providers: {
     aws: {
       region: "ap-southeast-1",  // Change to enabled region
     },
   },
   ```

### "IoT connection failed"

**Solution:**
```bash
# Check internet connection
ping amazon.com

# Restart sst dev
# Press Ctrl+C, then:
pnpm run dev
```

### "Port already in use"

**Solution:**

SST might already be running. Kill the process:

```bash
# Find SST processes
ps aux | grep sst

# Kill them
killall node

# Or on a specific port:
lsof -ti:12557 | xargs kill -9

# Restart
pnpm run dev
```

### TypeScript Errors

**Solution:**
```bash
# Check for syntax errors
pnpm run typecheck

# Reinstall dependencies
rm -rf node_modules
pnpm install
```

### "Module not found" Errors

**Solution:**

Make sure `package.json` has:
```json
{
  "type": "module"
}
```

And `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "bundler"
  }
}
```

### No Logs Appearing

**Solution:**

1. Check that `sst dev` is running
2. Make sure you're using `console.log` (not `console.debug`)
3. Verify the function is actually being called
4. Check for errors in the function

## Next Steps

Once everything is working:

1. **Read [QUICKSTART.md](QUICKSTART.md)** for a quick overview
2. **Read [README.md](README.md)** for comprehensive documentation
3. **Try the Live Reload demo** as described above
4. **Set breakpoints in VS Code** and debug
5. **Modify the Lambda functions** to add your own logic
6. **Deploy to production** when ready:
   ```bash
   pnpm run deploy --stage production
   ```

## Cleanup

When you're done testing:

### Stop Development

```bash
# In the terminal running `sst dev`:
# Press Ctrl+C
```

### Remove AWS Resources

```bash
pnpm run remove
```

This removes all infrastructure created by SST.

## Cost Considerations

**Development (sst dev):**
- Nearly free - stub Lambdas use minimal resources
- IoT WebSocket is free tier eligible
- Typical cost: < $0.01/day

**Deployed (production):**
- API Gateway: $1 per million requests
- Lambda: $0.20 per 1M requests + compute time
- Typical cost for testing: < $1/month

**To minimize costs:**
- Run `pnpm run remove` when not testing
- Use `removal: "remove"` for dev stages (already configured)
- Set up AWS billing alerts

## Support

If you encounter issues:

1. Check this troubleshooting guide
2. Read the full [README.md](README.md)
3. Check [SST v3 docs](https://sst.dev/docs)
4. Join [SST Discord](https://discord.gg/sst)
5. Check [SST GitHub Issues](https://github.com/sst/sst/issues)

---

**You're all set! Ready to experience Live Lambda Development! 🚀**

Continue to [QUICKSTART.md](QUICKSTART.md) for the quick start guide.
