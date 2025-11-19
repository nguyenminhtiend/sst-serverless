import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';

/**
 * GET /hello - Simple greeting endpoint
 *
 * This function demonstrates SST v3's Live Lambda Development features:
 * 1. Edit this message and save - see instant changes without redeployment
 * 2. Add console.log statements - they appear in your terminal immediately
 * 3. Set breakpoints in VS Code - they work with the debugger
 * 4. Check SST_DEV environment variable to detect local vs deployed execution
 *
 * 🔧 TRY THIS:
 * - Change the greeting message below and save this file
 * - Run the curl command again (or refresh your browser)
 * - Notice the change appears instantly (~10ms reload time)
 * - No redeployment needed!
 */

export async function handler(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> {
  // 🪵 Console logs stream to your local terminal in real-time
  console.log('🚀 Hello function invoked!');
  console.log('📍 Event details:', JSON.stringify(event, null, 2));

  // 🐛 BREAKPOINT: Set a breakpoint on the next line in VS Code
  // When using `sst dev`, execution will pause here and you can inspect variables
  const timestamp = new Date().toISOString();

  // 🔍 Detect if running locally vs deployed
  const isLocal = process.env.SST_DEV === 'true';
  const executionMode = isLocal ? 'LOCAL (Live Lambda)' : 'DEPLOYED (AWS)';

  console.log(`⚡ Execution mode: ${executionMode}`);
  console.log(`⏰ Timestamp: ${timestamp}`);

  // ✏️ EDIT THIS: Change the greeting message to test hot reload
  const greeting = 'Hello from SST v3 Live Lambda Development 123! 🎉';

  // 🎯 Try adding more fields here to see instant updates
  const response = {
    message: greeting,
    timestamp,
    executionMode,
    isLocal,
    appName: process.env.APP_NAME || 'Unknown',
    runtime: process.version,
    // 💡 Add your own fields here to test live reload
    tipOfTheDay: 'Edit this file and save - your changes appear instantly!'
  };

  console.log('✅ Response prepared:', response);

  // 🐛 BREAKPOINT: Set another breakpoint here to inspect the final response
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(response, null, 2)
  };
}

/**
 * 🧪 TESTING INSTRUCTIONS:
 *
 * 1. Start Live Lambda Development:
 *    pnpm run dev
 *
 * 2. Wait for deployment (first time takes ~30-60 seconds)
 *    You'll see: "✓ Complete" with your API endpoint URL
 *
 * 3. Test the endpoint:
 *    curl https://your-api-id.execute-api.us-east-1.amazonaws.com/hello
 *
 * 4. See the response with timestamp
 *
 * 5. Edit the greeting message above (line 37) and save
 *
 * 6. Run curl again - notice:
 *    - The change appears immediately
 *    - No redeployment happened
 *    - Console logs appeared in your terminal
 *    - The reload took ~10ms
 *
 * 7. Add a new console.log statement anywhere in this function
 *
 * 8. Run curl again - the log appears in your terminal instantly!
 *
 * 🐛 VS CODE DEBUGGING:
 *
 * 1. Set breakpoints by clicking left of line numbers
 * 2. Run `sst dev` in terminal
 * 3. Invoke the endpoint
 * 4. VS Code will pause at breakpoints automatically
 * 5. Inspect variables, step through code, etc.
 * 6. No special debug configuration needed!
 */
