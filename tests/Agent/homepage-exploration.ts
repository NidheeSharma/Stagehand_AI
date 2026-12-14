
import { createAgentSession } from "../../utils/stagehandManager";

async function main() {
  const { stagehand, page, close } = await createAgentSession();

  try {
    // Open application
    await page.goto("https://automationexercise.com/");

    console.log("Application opened:", await page.title());

    // AG-01: Homepage exploration
    const homepage = await stagehand.observe(
      "Identify the main navigation links and buttons on this homepage."
    );

    console.log("Homepage observations:", homepage.data);

    // AG-02: Navigation exploration
    const navigation = await stagehand.observe(
      "Identify all visible navigation links and explain their purpose."
    );

    console.log("Navigation observations:", navigation.data);

  } finally {
    await close();
  }
}

main().catch(console.error);
