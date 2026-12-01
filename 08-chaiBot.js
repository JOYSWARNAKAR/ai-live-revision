import { checkOpenAI } from "./01-ai.js";
import readline from "readline";

const client = await checkOpenAI();
const model = "openai/gpt-4o-mini";

console.log(client.baseURL);

const conversation = [];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const systemPrompt = "You are a helpful assistant that responds in 5 line.";

function askQuestion(userPrompt) {
  return new Promise((resolve) => {
    rl.question(userPrompt, (answer) => {
      resolve(answer);
    });
  });
}

while (true) {
  const userQuestion = await askQuestion("Ask a question: ");
  if (userQuestion.toLowerCase() === "exit") {
    console.log("Exiting...");
    break;
  }

   conversation.push({
    role: "user",
    content: userQuestion,
  });

  const stream = await client.chat.completions.create({
    model,
    stream: true,
    messages: [
      { role: "system", content: systemPrompt },
      ...conversation,
    ],
  });

  process.stdout.write("Chai Bot: ");

   let assistantResponse = "";

  for await (const message of stream) {
    const delta = message.choices[0]?.delta?.content;
    if (delta) {
      process.stdout.write(delta);
      assistantResponse += delta
    }
  }

  conversation.push({
    role: "assistant",
    content: assistantResponse,
  });
  
  console.log("\n");
}

rl.close();
