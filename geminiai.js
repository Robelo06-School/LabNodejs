const { GoogleGenAI } = require("@google/genai");
const { existsSync } = require("node:fs");
const { join } = require("node:path");

const envFile = join(__dirname, ".env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

async function main() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Set GEMINI_API_KEY in .env or your environment.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const interaction = await ai.interactions.create({
    model: "gemini-3.8-flash",
    input: "Explain how AI works in a few words",
  });
  console.log(interaction.output_text);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});