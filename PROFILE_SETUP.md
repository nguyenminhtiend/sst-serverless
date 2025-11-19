# AWS Profile Setup Guide

This project is configured to use the AWS CLI profile named **`sst`**.

## Quick Setup

### 1. Verify AWS CLI is Installed

```bash
aws --version
```

If not installed:
```bash
# macOS
brew install awscli

# Or download from: https://aws.amazon.com/cli/
```

### 2. Configure the `sst` Profile

```bash
aws configure --profile sst
```

You'll be prompted to enter:
- **AWS Access Key ID**: `AKIA...`
- **AWS Secret Access Key**: `********`
- **Default region name**: `ap-southeast-1`
- **Default output format**: `json`

### 3. Verify Configuration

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

✅ If you see output like above, you're ready to go!

## How the Profile is Used

The `sst.config.ts` file contains:

```typescript
providers: {
  aws: {
    profile: "sst",        // ← Profile name
    region: "ap-southeast-1",   // ← Default region
  },
},
```

When you run `sst dev`, SST automatically uses this profile.

## Alternative: Use a Different Profile

If you already have a different AWS profile configured:

1. Edit `sst.config.ts`
2. Change `profile: "sst"` to `profile: "your-profile-name"`
3. Save and run `pnpm run dev`

## Credentials File Location

Your AWS credentials are stored at:

**macOS/Linux:**
- `~/.aws/credentials`
- `~/.aws/config`

**Windows:**
- `%USERPROFILE%\.aws\credentials`
- `%USERPROFILE%\.aws\config`

## Manual Verification

Check if the `sst` profile exists:

```bash
# View credentials file
cat ~/.aws/credentials | grep -A 3 "\[sst\]"

# View config file
cat ~/.aws/config | grep -A 3 "\[profile sst\]"
```

## Troubleshooting

### Error: "No credentials found for profile 'sst'"

**Solution:** Configure the profile:
```bash
aws configure --profile sst
```

### Error: "Unable to locate credentials"

**Solutions:**

1. Verify profile exists:
   ```bash
   aws configure list --profile sst
   ```

2. Set AWS_PROFILE environment variable:
   ```bash
   export AWS_PROFILE=sst
   pnpm run dev
   ```

3. Use default profile in `sst.config.ts`:
   ```typescript
   providers: {
     aws: {
       // Remove or comment out the profile line
       region: "ap-southeast-1",
     },
   },
   ```

### Error: "Access Denied" or "Invalid Credentials"

**Solution:** Verify your credentials are valid:
```bash
aws sts get-caller-identity --profile sst
```

If this fails, reconfigure:
```bash
aws configure --profile sst
```

## Getting AWS Credentials

If you don't have AWS access keys:

1. Log in to [AWS Console](https://console.aws.amazon.com/)
2. Navigate to **IAM** → **Users** → **Your Username**
3. Click **Security credentials** tab
4. Click **Create access key**
5. Choose **CLI** as the use case
6. Download or copy the credentials
7. Run `aws configure --profile sst` and paste them

## Security Best Practices

- ✅ Never commit credentials to version control
- ✅ Use IAM roles for production environments
- ✅ Rotate access keys regularly
- ✅ Use least-privilege IAM policies
- ✅ Enable MFA on your AWS account

---

**Ready?** Run `pnpm run dev` to start Live Lambda Development! 🚀
