
import { localBrowser, Stagehand } from "@browserbasehq/stagehand";
import { stagehandConfig } from "../config/stagehand.config";

type StagehandInstance = Awaited<
  ReturnType<typeof Stagehand.create>
>;

export async function createAgentSession() {
  const browser = await localBrowser.launch({
    headless: stagehandConfig.headless,
  });

  let stagehand: StagehandInstance | undefined;

  try {
    stagehand = await Stagehand.create({
      browser,
      model: stagehandConfig.model,
    });

    const page = await browser.context.activePage();

    if (!page) {
      throw new Error("No active browser page found");
    }

    return {
      stagehand,
      page,
      close: async () => {
        try {
          await stagehand?.close();
        } finally {
          await browser.close();
        }
      },
    };

  } catch (error) {
    try {
      if (stagehand) {
        await stagehand.close();
      }
    } finally {
      await browser.close();
    }

    throw error;
  }
}
