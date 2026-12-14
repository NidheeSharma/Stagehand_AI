import "dotenv/config";

export const stagehandConfig = {
  headless: false,

  model: {
    modelName: process.env.STAGEHAND_MODEL as
      | `google/${string}`
      | `openai/${string}`
      | `anthropic/${string}`
      | `groq/${string}`
      | `cerebras/${string}`,

    apiKey: process.env.GEMINI_API_KEY,
  },
};