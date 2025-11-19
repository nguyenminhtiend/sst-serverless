# SST v3 Live Lambda Development Demo

A complete demonstration of SST v3's Live Lambda Development feature with TypeScript, showcasing instant hot reload (~10ms), real-time log streaming, and local debugging for AWS Lambda functions.

## 🚀 What is SST v3?

SST (Serverless Stack) v3 is a framework for building serverless applications on AWS with an incredible developer experience:

- **Live Lambda Development**: Run your Lambda functions locally while connected to AWS - changes reflect instantly (~10ms reload)
- **Pulumi Backend**: V3 uses Pulumi instead of CloudFormation, providing faster deployments (seconds vs minutes)
- **Real-time Logging**: All `console.log` statements stream directly to your terminal
- **VS Code Debugging**: Set breakpoints and debug Lambda functions as if they were local code
- **Type Safety**: Full TypeScript support for infrastructure and functions

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js 22+**
   ```bash
   node --version  # Should be v22.0.0 or higher
   ```
   Install from: https://nodejs.org/ or use `nvm`:
   ```bash
   nvm install 22
   nvm use 22
   ```

2. **pnpm v10+**
   ```bash
   pnpm --version  # Should be 10.0.0 or higher
   ```
   Install:
   ```bash
   npm install -g pnpm@10
   ```

3. **AWS Account & Credentials**

   This project is configured to use the AWS profile named `sst`.

   **Configure the `sst` profile:**
   ```bash
   # Install AWS CLI
   # macOS:
   brew install awscli

   # Configure the sst profile
   aws configure --profile sst
   # Enter:
   # - AWS Access Key ID
   # - AWS Secret Access Key
   # - Default region (e.g., ap-southeast-1)
   # - Default output format (json)
   ```

   **Verify credentials:**
   ```bash
   aws sts get-caller-identity --profile sst
   ```

   **Alternative: Use a different profile**

   To use a different profile, edit `sst.config.ts` and change:
   ```typescript
   providers: {
     aws: {
       profile: "your-profile-name", // Change this
       region: "ap-southeast-1",
     },
   },
   ```

## 🏗️ Project Structure

```
sst-v3-live-lambda-demo/
├── functions/              # Lambda function handlers
│   ├── hello.ts           # GET /hello - Simple greeting with timestamp
│   ├── calculate.ts       # POST /calculate - Math operations
│   └── random.ts          # GET /random - Random data generator
├── sst.config.ts          # SST v3 infrastructure configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md             # This file
```

## 📦 Installation

1. **Clone or navigate to this directory**
   ```bash
   cd sst-v3-live-lambda-demo
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

   This installs:
   - `sst` v3 - The SST framework
   - `typescript` - TypeScript compiler
   - `@types/aws-lambda` - Lambda type definitions
   - `@types/node` - Node.js type definitions

3. **Verify installation**
   ```bash
   pnpm sst version
   ```

## 🔥 Live Lambda Development

### Starting Live Development

1. **Start SST dev mode**
   ```bash
   pnpm run dev
   # or
   sst dev
   ```

2. **What happens:**
   ```
   ✓ Initialized SST
   ✓ Connected to AWS
   ✓ Building infrastructure...
   ✓ Deploying stub Lambdas...
   ✓ Setting up IoT connection...
   ✓ Complete

   Api: https://abc123xyz.execute-api.ap-southeast-1.amazonaws.com
   ```

   First deployment takes ~30-60 seconds. Subsequent startups are much faster.

3. **Behind the scenes:**
   - SST deploys "stub" Lambda functions to AWS
   - The stubs proxy requests to your local machine via AWS IoT WebSocket
   - Your actual code runs locally
   - Responses are sent back through the stub to API Gateway
   - This enables instant hot reload and local debugging

### Expected Console Output

When `sst dev` is running, you'll see:

```
SST v3.3.29  ready!

➜  App:     sst-v3-live-lambda-demo
➜  Stage:   dev
➜  Region:  ap-southeast-1

Api: https://abc123xyz.execute-api.ap-southeast-1.amazonaws.com

Watching for changes...
```

## 🧪 Testing the API

### Save the API URL

```bash
# Export for easy testing
export API_URL="https://abc123xyz.execute-api.ap-southeast-1.amazonaws.com"
```

Or copy the URL from the `sst dev` output.

### Test Each Endpoint

#### 1. GET /hello - Simple Greeting

```bash
# Basic test
curl $API_URL/hello

# Pretty output with jq
curl -s $API_URL/hello | jq .
```

**Expected Response:**
```json
{
  "message": "Hello from SST v3 Live Lambda Development! 🎉",
  "timestamp": "2025-11-18T18:15:30.123Z",
  "executionMode": "LOCAL (Live Lambda)",
  "isLocal": true,
  "appName": "SST v3 Live Lambda Demo",
  "runtime": "v22.9.0",
  "tipOfTheDay": "Edit this file and save - your changes appear instantly!"
}
```

**Console Output (in your terminal running `sst dev`):**
```
🚀 Hello function invoked!
📍 Event details: { ... }
⚡ Execution mode: LOCAL (Live Lambda)
⏰ Timestamp: 2025-11-18T18:15:30.123Z
✅ Response prepared: { ... }
```

#### 2. POST /calculate - Math Operations

```bash
# Addition
curl -X POST $API_URL/calculate \
  -H "Content-Type: application/json" \
  -d '{"a": 5, "b": 3, "operation": "add"}'

# Division
curl -X POST $API_URL/calculate \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 2, "operation": "divide"}'

# Power (exponentiation)
curl -X POST $API_URL/calculate \
  -H "Content-Type: application/json" \
  -d '{"a": 2, "b": 3, "operation": "power"}'

# Error case: division by zero
curl -X POST $API_URL/calculate \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 0, "operation": "divide"}'
```

**Expected Response (success):**
```json
{
  "a": 5,
  "b": 3,
  "operation": "add",
  "result": 8,
  "timestamp": "2025-11-18T18:15:30.456Z",
  "executionMode": "LOCAL (Live Lambda)"
}
```

**Expected Response (error):**
```json
{
  "error": "Calculation failed",
  "message": "Division by zero is not allowed",
  "timestamp": "2025-11-18T18:15:30.789Z"
}
```

#### 3. GET /random - Random Data

```bash
# Single request
curl -s $API_URL/random | jq .

# Multiple requests to see different random values
for i in {1..5}; do
  echo "Request $i:"
  curl -s $API_URL/random | jq '.random'
  echo ""
done
```

**Expected Response:**
```json
{
  "timestamp": "2025-11-18T18:15:31.123Z",
  "executionMode": "LOCAL (Live Lambda)",
  "requestId": "abc-123-def-456",
  "random": {
    "number": 0.7234567890123456,
    "numberInRange": 42,
    "boolean": true,
    "choice": "🍊 Orange",
    "dice": 4,
    "coin": "heads"
  },
  "metadata": {
    "generatedAt": "2025-11-18T18:15:31.123Z",
    "isLocal": true,
    "version": "1.0.0"
  }
}
```

### Using Test Scripts

The project includes convenient test scripts:

```bash
# Test all endpoints
pnpm run test

# Test individual endpoints
pnpm run test:hello
pnpm run test:calculate
pnpm run test:random
```

## ⚡ Live Reload Demonstration

This is where SST v3 really shines! Follow these steps to experience instant hot reload:

### Step-by-Step Live Reload Test

1. **Ensure `sst dev` is running**
   ```bash
   pnpm run dev
   ```

2. **Make initial request**
   ```bash
   curl $API_URL/hello
   ```
   Note the response message.

3. **Edit the Lambda function**

   Open `functions/hello.ts` in your editor and find this line (~37):
   ```typescript
   const greeting = "Hello from SST v3 Live Lambda Development! 🎉";
   ```

   Change it to:
   ```typescript
   const greeting = "WOW! This changed INSTANTLY with no redeployment! 🚀";
   ```

4. **Save the file**

   Watch your terminal running `sst dev`:
   ```
   ✓ Rebuilt functions/hello.ts (~10ms)
   ```

5. **Immediately test again** (no waiting, no redeployment)
   ```bash
   curl $API_URL/hello
   ```

   **Result:** The response has the new message! ⚡

6. **Add a console.log**

   In `functions/hello.ts`, add anywhere in the handler:
   ```typescript
   console.log("🎯 THIS IS A NEW LOG MESSAGE!");
   ```

7. **Save and test**
   ```bash
   curl $API_URL/hello
   ```

   **Result:** Your new log appears in the terminal immediately!

### What to Watch For

✅ **Instant reload** - Code changes appear in ~10ms
✅ **No redeployment** - No CloudFormation updates, no waiting
✅ **Real-time logs** - Console.logs stream to your terminal
✅ **Type checking** - TypeScript errors appear immediately
✅ **No cold starts** - Functions stay warm locally

### Performance Comparison

| Action | Traditional Deploy | SST v3 Live Lambda |
|--------|-------------------|-------------------|
| Code change | Edit code | Edit code |
| Build | ~5-10 seconds | ~10ms |
| Deploy | ~30-120 seconds | 0 seconds |
| Test | Make request | Make request |
| **Total time** | **~35-130 seconds** | **~10ms** |

That's **3,500x to 13,000x faster**! 🚀

## 🐛 VS Code Debugging

SST v3 supports full debugging with breakpoints - no special configuration needed!

### Setting Up Debugging

1. **Start SST dev**
   ```bash
   pnpm run dev
   ```

2. **Open your Lambda function in VS Code**
   - Open `functions/hello.ts` (or any function)

3. **Set breakpoints**
   - Click in the left margin next to line numbers
   - Red dots appear indicating breakpoints
   - Try setting breakpoints at lines marked with "🐛 BREAKPOINT" comments

4. **Invoke the function**
   ```bash
   curl $API_URL/hello
   ```

5. **VS Code pauses at breakpoint**
   - Execution stops at your breakpoint
   - You can:
     - Inspect variables (hover over them)
     - Check the call stack
     - Step through code (F10 = step over, F11 = step into)
     - Evaluate expressions in the Debug Console
     - Modify variables on the fly

6. **Continue execution**
   - Press F5 to continue
   - Or use the debug controls

### Debugging Tips

```typescript
// Set breakpoint here to inspect incoming event
const timestamp = new Date().toISOString();

// Set breakpoint here to inspect computed values
const response = { ... };

// Set breakpoint in error handlers to debug failures
catch (error) {
  // Breakpoint here
  console.error("Error:", error);
}
```

### Using SST_DEV Environment Variable

Detect if code is running locally vs deployed:

```typescript
const isLocal = process.env.SST_DEV === "true";

if (isLocal) {
  console.log("🏠 Running locally with Live Lambda");
  // More verbose logging for development
} else {
  console.log("☁️ Running in AWS");
  // Production logging
}
```

## 🏗️ SST v3 Architecture

### How Live Lambda Works

```
┌─────────────────┐
│   Your Request  │
└────────┬────────┘
         │
         v
┌─────────────────┐
│  API Gateway    │  (Real AWS resource)
└────────┬────────┘
         │
         v
┌─────────────────┐
│  Stub Lambda    │  (Deployed to AWS)
└────────┬────────┘
         │
         v (via AWS IoT WebSocket)
┌─────────────────┐
│  Your Local     │  (Your actual code)
│  Machine        │  (Runs in dev mode)
└────────┬────────┘
         │
         v (response)
┌─────────────────┐
│  Stub Lambda    │  (Returns response)
└────────┬────────┘
         │
         v
┌─────────────────┐
│  API Gateway    │  (Returns to client)
└────────┬────────┘
         │
         v
┌─────────────────┐
│   Response      │
└─────────────────┘
```

### Pulumi vs CloudFormation

SST v3 uses Pulumi instead of CloudFormation:

| Feature | CloudFormation (v2) | Pulumi (v3) |
|---------|-------------------|-------------|
| Initial deploy | ~2-5 minutes | ~30-60 seconds |
| Update deploy | ~1-3 minutes | ~10-30 seconds |
| State management | CloudFormation Stack | Pulumi State |
| Resource diffing | Limited | Excellent |
| Rollback | Automatic | Configurable |
| Programming model | JSON/YAML | TypeScript |

### AWS Resources Created

When you run `sst dev`, the following AWS resources are created:

1. **API Gateway HTTP API** - Your REST API endpoint
2. **Lambda Functions (stubs)** - Minimal functions that proxy to local
3. **IAM Roles** - Execution roles for Lambda functions
4. **IoT Core** - WebSocket connection for local proxy
5. **CloudWatch Log Groups** - For deployed environments

**Cost:** Development is nearly free - stubs use minimal resources.

## 📝 Modifying the Project

### Adding a New Endpoint

1. **Create a new Lambda function**

   `functions/status.ts`:
   ```typescript
   import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";

   export async function handler(
     event: APIGatewayProxyEventV2
   ): Promise<APIGatewayProxyResultV2> {
     console.log("📊 Status function invoked!");

     return {
       statusCode: 200,
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({
         status: "healthy",
         timestamp: new Date().toISOString(),
         uptime: process.uptime(),
       }),
     };
   }
   ```

2. **Add route in `sst.config.ts`**

   In the `run()` function, add:
   ```typescript
   api.route("GET /status", {
     handler: "functions/status.handler",
     runtime: "nodejs22.x",
     nodejs: {
       esbuild: {
         minify: false,
         sourcemap: true,
         format: "esm",
       },
     },
     timeout: "30 seconds",
     memory: "512 MB",
   });
   ```

3. **Save both files**

   SST will automatically:
   - Rebuild the infrastructure
   - Deploy the new route
   - Hot reload is ready

4. **Test immediately**
   ```bash
   curl $API_URL/status
   ```

### Changing Infrastructure

Edit `sst.config.ts`:

```typescript
// Change region
providers: {
  aws: {
    region: "us-west-2",  // Changed from ap-southeast-1
  },
},

// Add environment variables
api.route("GET /hello", {
  handler: "functions/hello.handler",
  environment: {
    APP_NAME: "My Cool App",
    DEBUG: "true",
  },
});

// Increase memory/timeout
timeout: "60 seconds",
memory: "1024 MB",
```

## 🚀 Deployment

### Deploy to AWS

```bash
# Deploy to dev stage
pnpm run deploy

# Deploy to production
pnpm run deploy --stage production
```

### What Gets Deployed

1. **Real Lambda functions** - Your actual code (not stubs)
2. **API Gateway** - Production API endpoint
3. **IAM roles and policies**
4. **CloudWatch Log Groups**

### View Deployed Resources

```bash
# Show outputs
sst show Api

# List all resources
sst list

# View in AWS Console
# Navigate to: API Gateway, Lambda, CloudWatch
```

### Remove Resources

```bash
# Remove dev stage
pnpm run remove

# Remove production stage
pnpm run remove --stage production
```

## 🔧 Troubleshooting

### `sst dev` fails to start

1. **Check AWS credentials**
   ```bash
   aws sts get-caller-identity
   ```

2. **Check region**
   - Ensure your AWS credentials have access to the region in `sst.config.ts`
   - Some regions require explicit opt-in

3. **Check Node version**
   ```bash
   node --version  # Should be v22+
   ```

### Hot reload not working

1. **Check console for errors** in the terminal running `sst dev`
2. **Ensure file is saved** - some editors don't auto-save
3. **Check TypeScript errors** - syntax errors prevent rebuild
4. **Restart `sst dev`** if issues persist

### No logs appearing

1. **Ensure you're using `console.log`** not `console.debug`
2. **Check that `sst dev` is running** in the same terminal
3. **Verify function is actually being invoked** - check API response

### Import/Module errors

1. **Check `tsconfig.json`** has correct module settings
2. **Ensure `package.json` has `"type": "module"`**
3. **Use `.ts` extensions** for TypeScript files
4. **Run `pnpm install`** to ensure dependencies are installed

### AWS IoT Connection Issues

```bash
# SST uses IoT for local proxy - if this fails:
# 1. Check internet connection
# 2. Check AWS service status
# 3. Restart `sst dev`
# 4. Check AWS IoT Core permissions
```

## 📚 Additional Resources

### Documentation

- **SST v3 Docs**: https://sst.dev/docs
- **SST v3 Live Lambda**: https://sst.dev/docs/live
- **AWS Lambda**: https://docs.aws.amazon.com/lambda/
- **API Gateway**: https://docs.aws.amazon.com/apigateway/

### SST v3 Features

- **Components**: Pre-built infrastructure patterns
- **Secrets**: Encrypted environment variables
- **Linking**: Connect resources with type safety
- **Console**: Web-based dashboard for your app
- **Auth**: Built-in authentication providers

### Upgrading from SST v2

If you're familiar with SST v2, key differences in v3:

1. **Pulumi instead of CDK/CloudFormation**
2. **Different config syntax** - `sst.config.ts` vs `stacks/`
3. **Component-based** instead of constructs
4. **Faster deployments** - seconds vs minutes
5. **Improved Live Lambda** - ~10ms vs ~100ms reload

## 🎯 Next Steps

Now that you have Live Lambda Development working, try:

1. **Add database** - Try adding DynamoDB or RDS
2. **Add authentication** - Integrate Cognito or Auth0
3. **Add file uploads** - Use S3 with presigned URLs
4. **Add scheduled functions** - Use EventBridge cron
5. **Add WebSockets** - Real-time communication
6. **Deploy to production** - Use `--stage production`

## 💡 Tips & Best Practices

### Development

- **Keep `sst dev` running** - Restart only when needed
- **Use console.log liberally** - They're free in dev mode
- **Set breakpoints often** - Debugging is instant
- **Test incrementally** - Change, save, test cycle is ~10ms

### Performance

- **Minimize cold starts** - Use provisioned concurrency in production
- **Optimize bundle size** - Keep dependencies minimal
- **Use esbuild** - Already configured for fast builds
- **Monitor memory usage** - Adjust Lambda memory as needed

### Cost Optimization

- **Dev stage is cheap** - Stubs use minimal compute
- **Remove unused stages** - Use `sst remove`
- **Use `removal: "remove"`** - Auto-cleanup for dev stages
- **Monitor AWS costs** - Set up billing alerts

## 🤝 Contributing

This is a demo project, but feel free to:

- Add more Lambda examples
- Improve error handling
- Add tests
- Enhance documentation

## 📄 License

MIT - Use this project as a template for your own SST v3 applications!

---

**Happy coding with SST v3! 🚀**

If you encounter issues or have questions, check the [SST Discord](https://discord.gg/sst) community.
