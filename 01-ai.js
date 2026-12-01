import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.OPENROUTER_API_KEY;

export const apikeyChecker = () => {
  if (!API_KEY) {
    console.error(
      "Error: OPENAI_API_KEY is not set in the environment variables.",
    );
    process.exit(1);
  }
};

// process.exit(1); immediately stops the Node.js process.
// 1 means failure/error
// 0 means success
// No code afterward is executed

// A cleaner alternative is to throw an error, allowing callers to handle it:
// if (!API_KEY) {
//   throw new Error("OPENAI_API_KEY is not set");
// }

export const checkOpenAI = async () => {
  const openai = (await import("openai")).default; // Imported lazily only where it’s needed, rather than at the top of the file.
  const client = new openai.OpenAI({
    apiKey: API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
  });

  if (!client) {
    console.error("Error: Failed to initialize OpenAI client.");
    process.exit(1);
  }
  console.log("OpenAI client initialized successfully.");
  return client;
};
