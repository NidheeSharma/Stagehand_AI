
import { createAgentSession } from "../../utils/stagehandManager";

async function main() {
  const { stagehand, page, close } = await createAgentSession();

  try {
    // Step 1: Open application
    await page.goto("https://automationexercise.com/");

    console.log("Application opened:", await page.title());

    // Step 2: Navigate to Signup / Login
    console.log("\nStep 1: Opening Signup page...");

    await stagehand.act(
      "Click the Signup / Login link in the navigation menu."
    );

    // Step 3: Identify signup form
    console.log("\nStep 2: Exploring signup form...");

    const signupForm = await stagehand.extract(
      "Identify the New User Signup form. Extract its heading, " +
      "input field labels, placeholders and signup button text. " +
      "Also identify whether any fields appear mandatory."
    );

    console.log("\n===== SIGNUP FORM DETAILS =====");
    console.log(signupForm);

    // Step 4: Enter registration details
    console.log("\nStep 3: Entering signup details...");

    await stagehand.act(
      "In the New User Signup form, enter the name 'QA Agent Test' " +
      "and email 'qa.agent.test.2026@example.com'. " +
      "Then click the Signup button."
    );

    // Step 5: Inspect account information page
    console.log("\nStep 4: Exploring account information...");

    const accountForm = await stagehand.extract(
      "Analyze the current page. Determine whether an account " +
      "information form is displayed. If it is, extract all visible " +
      "field labels, input types, dropdown options and required indicators. " +
      "Do not submit the form."
    );

    console.log("\n===== ACCOUNT INFORMATION =====");
    console.log(accountForm);

    // Step 6: Explore validation
    console.log("\nStep 5: Exploring required field validation...");

    const validation = await stagehand.observe(
      "Identify the Create Account button and any visible required " +
      "field indicators. Determine which fields appear mandatory. " +
      "Do not click Create Account or submit registration."
    );

    console.log("\n===== REGISTRATION VALIDATION =====");
    console.log(validation.data);

    console.log("\nRegistration exploration completed!");

  } finally {
    await close();
  }
}

main().catch(console.error);
