
import { createAgentSession } from "../../utils/stagehandManager";

async function main() {
  const { stagehand, page, close } = await createAgentSession();

  try {
    // Step 1: Open application
    await page.goto("https://automationexercise.com/");

    console.log("Application opened:", await page.title());

    // Step 2: Navigate to Products
    console.log("\nStep 1: Finding Products navigation...");

    await stagehand.act(
      "Click the Products link in the main navigation menu."
    );

    // Step 3: Understand product listing
    console.log("\nStep 2: Exploring available products...");

    const productList = await stagehand.observe(
      "Identify the available products and their visible names and prices. " +
      "Also identify the product search field."
    );

    console.log("Product listing:", productList.data);

    // Step 4: Search for a product
    console.log("\nStep 3: Searching for Blue Top...");

    await stagehand.act(
      "Use the product search field to search for Blue Top."
    );

    // Step 5: Extract search results
    console.log("\nStep 4: Extracting search results...");

    const searchResults = await stagehand.extract(
      "Extract the matching product names and prices from the search results. " +
      "Do not include products that are not visible in the results."
    );

    console.log("\nSearch results:", searchResults);

    // Step 6: Open matching product
    console.log("\nStep 5: Opening product details...");

    await stagehand.act(
      "Open the product named Blue Top from the search results."
    );

    // Step 7: Extract product details
    console.log("\nStep 6: Extracting product details...");

    const productDetails = await stagehand.extract(
      "Extract the following product details from the current page: " +
      "product name, price, category, availability, brand and quantity field. " +
      "Return the information in a structured format. " +
      "If any information is unavailable, mention it as unavailable."
    );

    console.log("\n===== PRODUCT DETAILS =====");
    console.log(productDetails);

    console.log("\nProduct discovery completed!");

  } finally {
    await close();
  }
}

main().catch(console.error);
