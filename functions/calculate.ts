import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";

/**
 * POST /calculate - Mathematical calculation endpoint
 *
 * Accepts JSON: { "a": number, "b": number, "operation": string }
 * Operations: "add", "subtract", "multiply", "divide"
 *
 * This function demonstrates:
 * - Request body parsing
 * - Input validation and error handling
 * - Business logic execution
 * - Live reload with complex operations
 *
 * 🔧 TRY THIS:
 * - Add a new operation (e.g., "power", "modulo")
 * - Save the file
 * - Test immediately without redeployment
 */

interface CalculateRequest {
  a: number;
  b: number;
  operation: "add" | "subtract" | "multiply" | "divide" | "power" | "modulo";
}

interface CalculateResponse {
  a: number;
  b: number;
  operation: string;
  result: number;
  timestamp: string;
  executionMode: string;
}

interface ErrorResponse {
  error: string;
  message: string;
  timestamp: string;
}

export async function handler(
  event: APIGatewayProxyEventV2
): Promise<APIGatewayProxyResultV2> {
  console.log("🧮 Calculate function invoked!");
  console.log("📦 Raw body:", event.body);

  const timestamp = new Date().toISOString();
  const isLocal = process.env.SST_DEV === "true";
  const executionMode = isLocal ? "LOCAL (Live Lambda)" : "DEPLOYED (AWS)";

  console.log(`⚡ Execution mode: ${executionMode}`);

  try {
    // 🐛 BREAKPOINT: Set breakpoint here to inspect incoming request
    if (!event.body) {
      throw new Error("Request body is required");
    }

    // Parse and validate request body
    const body: CalculateRequest = JSON.parse(event.body);
    console.log("📥 Parsed request:", body);

    // Validate required fields
    if (typeof body.a !== "number" || typeof body.b !== "number") {
      throw new Error("Fields 'a' and 'b' must be numbers");
    }

    if (!body.operation) {
      throw new Error("Field 'operation' is required");
    }

    // 🐛 BREAKPOINT: Set breakpoint here to inspect validated input
    let result: number;

    // ✏️ EDIT THIS: Add new operations to test hot reload
    // Try adding: "power", "modulo", "max", "min"
    switch (body.operation) {
      case "add":
        console.log(`➕ Adding ${body.a} + ${body.b}`);
        result = body.a + body.b;
        break;

      case "subtract":
        console.log(`➖ Subtracting ${body.a} - ${body.b}`);
        result = body.a - body.b;
        break;

      case "multiply":
        console.log(`✖️ Multiplying ${body.a} * ${body.b}`);
        result = body.a * body.b;
        break;

      case "divide":
        if (body.b === 0) {
          throw new Error("Division by zero is not allowed");
        }
        console.log(`➗ Dividing ${body.a} / ${body.b}`);
        result = body.a / body.b;
        break;

      // 💡 TRY ADDING THESE OPERATIONS:
      case "power":
        console.log(`🔢 Calculating ${body.a} ^ ${body.b}`);
        result = Math.pow(body.a, body.b);
        break;

      case "modulo":
        console.log(`📐 Calculating ${body.a} % ${body.b}`);
        result = body.a % body.b;
        break;

      default:
        throw new Error(
          `Unknown operation: ${body.operation}. Supported: add, subtract, multiply, divide, power, modulo`
        );
    }

    // 🐛 BREAKPOINT: Set breakpoint here to inspect calculation result
    const response: CalculateResponse = {
      a: body.a,
      b: body.b,
      operation: body.operation,
      result,
      timestamp,
      executionMode,
    };

    console.log("✅ Calculation successful:", response);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(response, null, 2),
    };
  } catch (error) {
    // 🐛 BREAKPOINT: Set breakpoint here to debug errors
    console.error("❌ Error processing request:", error);

    const errorMessage = error instanceof Error ? error.message : "Unknown error";

    const errorResponse: ErrorResponse = {
      error: "Calculation failed",
      message: errorMessage,
      timestamp,
    };

    // ✏️ EDIT THIS: Change error messages to test hot reload
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(errorResponse, null, 2),
    };
  }
}

/**
 * 🧪 TESTING INSTRUCTIONS:
 *
 * 1. Test addition:
 *    curl -X POST https://your-api.execute-api.us-east-1.amazonaws.com/calculate \
 *      -H "Content-Type: application/json" \
 *      -d '{"a": 5, "b": 3, "operation": "add"}'
 *
 *    Expected: {"result": 8, ...}
 *
 * 2. Test division:
 *    curl -X POST https://your-api.execute-api.us-east-1.amazonaws.com/calculate \
 *      -H "Content-Type: application/json" \
 *      -d '{"a": 10, "b": 2, "operation": "divide"}'
 *
 *    Expected: {"result": 5, ...}
 *
 * 3. Test error handling (division by zero):
 *    curl -X POST https://your-api.execute-api.us-east-1.amazonaws.com/calculate \
 *      -H "Content-Type: application/json" \
 *      -d '{"a": 10, "b": 0, "operation": "divide"}'
 *
 *    Expected: {"error": "Calculation failed", "message": "Division by zero...", ...}
 *
 * 4. Test invalid operation:
 *    curl -X POST https://your-api.execute-api.us-east-1.amazonaws.com/calculate \
 *      -H "Content-Type: application/json" \
 *      -d '{"a": 5, "b": 3, "operation": "invalid"}'
 *
 * 5. Test new operations (power):
 *    curl -X POST https://your-api.execute-api.us-east-1.amazonaws.com/calculate \
 *      -H "Content-Type: application/json" \
 *      -d '{"a": 2, "b": 3, "operation": "power"}'
 *
 *    Expected: {"result": 8, ...}
 *
 * 🔥 LIVE RELOAD TEST:
 * 1. Uncomment the "power" or "modulo" case in the switch statement
 * 2. Save the file
 * 3. Immediately test with curl
 * 4. Notice the new operation works without redeployment!
 * 5. Check your terminal for console.log output
 */
