# AI Live Revision

A collection of small JavaScript examples exploring chat completions, prompts, conversation history, streaming responses, and tool calling with the OpenAI JavaScript SDK and OpenRouter.

## Requirements

- Node.js and npm
- An OpenRouter API key for the examples that call a model

## Setup

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Create a local environment file from the example:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Open `.env` and replace the placeholder with your OpenRouter API key:

   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key
   ```

   Keep `.env` private; it is excluded from Git.


## Codebase Structure

| File or folder | What it does |
| --- | --- |
| `01-ai.js` | Loads environment variables and exports the OpenRouter client setup and an API-key checker. |
| `02-ai.js` | Sends a chat completion with a system prompt and displays the response and token-usage statistics. |
| `03-ai.js` | Defines a reusable question helper and compares responses from different support-agent personas. |
| `04-ai.js` | Sends two independent questions with a short-response instruction. |
| `05-ai.js` | Keeps user and assistant messages in an array and includes that conversation history in the next request. |
| `06-await-for.js` | Defines a local async iterable and consumes it with `for await...of`. |
| `07-ai.js` | Requests a streamed chat completion and writes response text to the terminal as chunks arrive. |
| `08-chaiBot.js` | Provides an interactive terminal chat that streams replies and retains conversation history until the user enters `exit`. |
| `09-aiToolCall.js` | Sends a calculator tool definition to the model, runs the requested calculation locally, and sends the tool result back. |
| `tools/calculator.js` | Implements addition, subtraction, multiplication, and division, and describes the calculator function for model tool calling. |
| `.env.example` | Template for the required `OPENROUTER_API_KEY` environment variable. |
| `.gitignore` | Excludes `.env`, installed dependencies, logs, and common generated files from Git. |
| `package.json` | Declares the project as an ES module and lists the `dotenv` and `openai` dependencies. |
| `package-lock.json` | Records the exact dependency versions installed by npm. |

## Notes

- The examples use the `openai/gpt-4o-mini` model through OpenRouter.
- Each numbered script is an independent example; run only the one you want to explore.
- The package does not define npm scripts, so invoke examples with `node <filename>`.
