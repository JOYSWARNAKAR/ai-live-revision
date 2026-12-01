import { checkOpenAI } from "./01-ai.js";

const client = await checkOpenAI();
const model = "openai/gpt-4o-mini";

console.log(client.baseURL);

async function askQuestion(systemPrompt, userPrompt) {
  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });
  return response.choices[0].message.content;
}

const userQuestion1 = "My name is Joy, tell me a good indian movie name?";

const friendly = await askQuestion(
  "You always respond in 1 line",
  userQuestion1,
);

console.log("++++++++++ Friendly response: ++++++++++");
console.log(friendly);

const userQuestion2 = "Tell me my Name";

const formal = await askQuestion("You always respond in 1 line", userQuestion2);

console.log("++++++++++ Formal response: ++++++++++");
console.log(formal);
