import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";

/**
 * GET /random - Random data generator
 *
 * Generates various types of random data to demonstrate:
 * - Dynamic data generation
 * - Complex response objects
 * - Multiple data types
 * - Live reload with randomization
 *
 * 🔧 TRY THIS:
 * - Add new random data generators (e.g., random color, UUID)
 * - Save the file
 * - Test immediately to see new fields
 */

interface RandomResponse {
  timestamp: string;
  executionMode: string;
  requestId: string;
  random: {
    number: number;
    numberInRange: number;
    boolean: boolean;
    choice: string;
    dice: number;
    coin: "heads" | "tails";
    // 💡 Add your own random fields here
    uuid?: string;
    color?: string;
    percentage?: number;
  };
  metadata: {
    generatedAt: string;
    isLocal: boolean;
    version: string;
  };
}

/**
 * Generate a random integer between min and max (inclusive)
 */
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a random choice from an array
 */
function randomChoice<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * Generate a simple UUID v4
 * 💡 TRY THIS: Uncomment this function and add uuid to the response
 */
function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Generate a random hex color
 * 💡 TRY THIS: Uncomment this function and add color to the response
 */
function generateRandomColor(): string {
  return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

export async function handler(
  event: APIGatewayProxyEventV2
): Promise<APIGatewayProxyResultV2> {
  console.log("🎲 Random function invoked!");
  console.log("📍 Request context:", {
    requestId: event.requestContext.requestId,
    sourceIp: event.requestContext.http.sourceIp,
    userAgent: event.requestContext.http.userAgent,
  });

  const timestamp = new Date().toISOString();
  const isLocal = process.env.SST_DEV === "true";
  const executionMode = isLocal ? "LOCAL (Live Lambda)" : "DEPLOYED (AWS)";

  console.log(`⚡ Execution mode: ${executionMode}`);

  // 🐛 BREAKPOINT: Set breakpoint here to inspect before generation

  // Generate random data
  const randomNumber = Math.random();
  console.log(`🎲 Generated random number: ${randomNumber}`);

  const randomInRange = randomInt(1, 100);
  console.log(`🎯 Random number in range [1-100]: ${randomInRange}`);

  const randomBoolean = Math.random() > 0.5;
  console.log(`🔀 Random boolean: ${randomBoolean}`);

  // ✏️ EDIT THIS: Add more choices to test hot reload
  const choices = [
    "🍎 Apple",
    "🍌 Banana",
    "🍊 Orange",
    "🍇 Grapes",
    "🍓 Strawberry",
    "🥝 Kiwi",
    "🍑 Peach",
    "🍍 Pineapple",
  ];
  const randomFruit = randomChoice(choices);
  console.log(`🍎 Random fruit choice: ${randomFruit}`);

  const diceRoll = randomInt(1, 6);
  console.log(`🎲 Dice roll (1-6): ${diceRoll}`);

  const coinFlip = Math.random() > 0.5 ? "heads" : "tails";
  console.log(`🪙 Coin flip: ${coinFlip}`);

  // 🐛 BREAKPOINT: Set breakpoint here to inspect generated data

  // ✏️ EDIT THIS: Uncomment these lines to add more random data
  // const uuid = generateUUID();
  // console.log(`🆔 Generated UUID: ${uuid}`);
  //
  // const color = generateRandomColor();
  // console.log(`🎨 Random color: ${color}`);
  //
  // const percentage = Math.floor(Math.random() * 101);
  // console.log(`📊 Random percentage: ${percentage}%`);

  const response: RandomResponse = {
    timestamp,
    executionMode,
    requestId: event.requestContext.requestId,
    random: {
      number: randomNumber,
      numberInRange: randomInRange,
      boolean: randomBoolean,
      choice: randomFruit,
      dice: diceRoll,
      coin: coinFlip,
      // 💡 Add these fields when you uncomment the generators above:
      // uuid,
      // color,
      // percentage,
    },
    metadata: {
      generatedAt: new Date().toISOString(),
      isLocal,
      version: "1.0.0",
    },
  };

  console.log("✅ Random data generated successfully!");
  console.log("📤 Response size:", JSON.stringify(response).length, "bytes");

  // 🐛 BREAKPOINT: Set breakpoint here to inspect final response
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "X-Request-Id": event.requestContext.requestId,
    },
    body: JSON.stringify(response, null, 2),
  };
}

/**
 * 🧪 TESTING INSTRUCTIONS:
 *
 * 1. Test basic random data generation:
 *    curl https://your-api.execute-api.us-east-1.amazonaws.com/random
 *
 * 2. Call multiple times to see different random values:
 *    for i in {1..5}; do
 *      echo "Request $i:"
 *      curl -s https://your-api.execute-api.us-east-1.amazonaws.com/random | jq '.random'
 *      echo ""
 *    done
 *
 * 3. Test with pretty output:
 *    curl -s https://your-api.execute-api.us-east-1.amazonaws.com/random | jq .
 *
 * 🔥 LIVE RELOAD TEST:
 *
 * 1. Run initial test:
 *    curl -s https://your-api.execute-api.us-east-1.amazonaws.com/random | jq '.random'
 *
 * 2. Uncomment the UUID, color, and percentage generators in the code
 *
 * 3. Save the file (notice the ~10ms reload in terminal)
 *
 * 4. Run the curl command again immediately:
 *    curl -s https://your-api.execute-api.us-east-1.amazonaws.com/random | jq '.random'
 *
 * 5. Notice the new fields appear without redeployment!
 *
 * 6. Check your terminal for all the console.log output
 *
 * 🎨 MORE IDEAS TO TEST:
 * - Add a random quote generator
 * - Add random emoji picker
 * - Add random date generator
 * - Add random coordinates (latitude/longitude)
 * - Add random temperature in C/F
 * - Add each one, save, and test immediately!
 */
