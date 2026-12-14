
import { createAgentSession } from "../../utils/stagehandManager";

async function main() {
  const { stagehand, page, close } = await createAgentSession();

  try {
    // Step 1: Open application
    await page.goto("https://automationexercise.com/");

    console.log("Application opened:", await page.title());

    // Step 2: Navigate to Products
    console.log("\nStep 1: Navigating to Products...");

    await stagehand.act(
      "Click the Products link in the navigation menu."
    );

    // Step 3: Identify a product
    console.log("\nStep 2: Identifying a product...");

    const product = await stagehand.observe(
      "Find the first visible product and identify its name, price " +
      "and Add to cart button."
    );

    console.log("Product identified:", product.data);

    // Step 4: Add product to cart
    console.log("\nStep 3: Adding product to cart...");

    await stagehand.act(
      "Click the Add to cart button for the first available product."
    );

    // Step 5: Handle confirmation
    console.log("\nStep 4: Checking cart confirmation...");

    const confirmation = await stagehand.observe(
      "Inspect the current page or popup. Identify whether a product " +
      "was successfully added to the cart and find the View Cart option."
    );

    console.log("Cart confirmation:", confirmation.data);

    // Step 6: Open cart
    console.log("\nStep 5: Opening shopping cart...");

    await stagehand.act(
      "Click View Cart to open the shopping cart."
    );

    // Step 7: Extract cart information
    console.log("\nStep 6: Extracting cart details...");

    const cartDetails = await stagehand.extract(
      "Analyze the shopping cart and extract: " +
      "product name, product price, quantity and total price. " +
      "Also identify whether the cart contains the selected product. " +
      "Return the results in a structured format. " +
      "Do not assume missing information."
    );

    console.log("\n===== CART DETAILS =====");
    console.log(cartDetails);

    console.log("\nCart exploration completed!");

  } finally {
    await close();
  }
}

main().catch(console.error);
