
import { createAgentSession } from "../../utils/stagehandManager";

async function main() {
  const { stagehand, page, close } = await createAgentSession();

  try {
    // Open AutomationExercise
    await page.goto("https://automationexercise.com/");

    console.log("Application opened:", await page.title());

    // AG-01: Inspect homepage
    console.log("\nStep 1: Inspecting homepage...");

    const result = await stagehand.observe(
      "Identify the main navigation links and buttons on this homepage."
    );

    console.log("AI Agent Observations:", result.data);

    // AG-02: Identify first available product
    console.log("\nStep 2: Identifying first available product...");

    const result1 = await stagehand.observe(
      "Find the first available product and identify its name, price " +
      "and Add to cart button."
    );

    console.log("Product Observations:", result1.data);

    console.log("\nAI Agent exploration completed!");

  } finally {
    await close();
  }
}

main().catch(console.error);
