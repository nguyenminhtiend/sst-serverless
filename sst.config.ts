/// <reference path="./.sst/platform/config.d.ts" />

/**
 * SST v3 Configuration File
 *
 * SST v3 uses Pulumi under the hood instead of CloudFormation (SST v2)
 * This provides:
 * - Faster deployments (seconds vs minutes)
 * - Better state management
 * - Improved infrastructure diffing
 * - ~10ms hot reload for Live Lambda Development
 */

export default $config({
  app(input) {
    return {
      name: "sst-v3-live-lambda-demo",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
      providers: {
        aws: {
          profile: "sst", // AWS profile to use
          region: "ap-southeast-1", // Singapore region
        },
      },
    };
  },
  async run() {
    /**
     * API Gateway HTTP API with Lambda Integration
     *
     * SST v3's Live Lambda Development works by:
     * 1. Deploying stub Lambda functions to AWS
     * 2. The stub proxies requests to your local machine via IoT WebSocket
     * 3. Your local code executes and returns the response
     * 4. Changes to code are reflected instantly (~10ms reload)
     * 5. Console.logs stream directly to your terminal
     */
    const api = new sst.aws.ApiGatewayV2("Api", {
      cors: {
        allowOrigins: ["*"],
        allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowHeaders: ["Content-Type", "Authorization"],
      },
    });

    /**
     * Lambda Function: GET /hello
     *
     * Simple greeting endpoint that demonstrates:
     * - Live code reloading
     * - Real-time log streaming
     * - Timestamp to verify instant updates
     */
    api.route("GET /hello", {
      handler: "functions/hello.handler",
      runtime: "nodejs22.x",
      nodejs: {
        esbuild: {
          // esbuild configuration for fast bundling
          minify: false, // Keep readable for development
          sourcemap: true, // Enable source maps for debugging
          format: "esm",
        },
      },
      // Increase timeout for debugging sessions
      timeout: "30 seconds",
      memory: "512 MB",
      // Environment variables
      environment: {
        APP_NAME: "SST v3 Live Lambda Demo",
      },
    });

    /**
     * Lambda Function: POST /calculate
     *
     * Calculation endpoint that demonstrates:
     * - Request body parsing
     * - Error handling
     * - Business logic execution
     */
    api.route("POST /calculate", {
      handler: "functions/calculate.handler",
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

    /**
     * Lambda Function: GET /random
     *
     * Random data generator that demonstrates:
     * - Dynamic data generation
     * - Multiple data types in response
     * - Console logging for debugging
     */
    api.route("GET /random", {
      handler: "functions/random.handler",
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

    /**
     * Output the API endpoint URL
     * This will be displayed after deployment and can be used for testing
     */
    return {
      ApiEndpoint: api.url,
    };
  },
});
