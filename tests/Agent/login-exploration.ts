
import { createAgentSession } from "../../utils/stagehandManager";

async function main() {
  const { stagehand, page, close } = await createAgentSession();

  try {
    // Step 1: Open application
    await page.goto("https://automationexercise.com/");

    console.log("Application opened:", await page.title());

    // Step 2: Navigate to Login
    console.log("\nStep 1: Opening Login page...");

    await stagehand.act(
      "Click the Signup / Login link in the navigation menu."
    );

    // Step 3: Explore login and registration forms
    console.log("\nStep 2: Exploring login forms...");

    const formDetails = await stagehand.extract(
      "Analyze the current page. Identify the login form and " +
      "registration form separately. Extract their headings, " +
      "input field labels, placeholders and submit button names. " +
      "Return the information in a structured format."
    );

    console.log("\n===== LOGIN FORM DETAILS =====");
    console.log(formDetails);

    // Step 4: Submit invalid credentials
    console.log("\nStep 3: Testing invalid login credentials...");

    await stagehand.act(
      "In the login form, enter the email address " +
      "'invaliduser123@example.com' and password 'WrongPassword123'. " +
      "Then click the Login button. Do not interact with the signup form."
    );

    // Step 5: Observe error message
    console.log("\nStep 4: Checking login error...");

    const loginResult = await stagehand.extract(
      "Inspect the login page after submitting the credentials. " +
      "Identify whether login succeeded or failed. " +
      "Extract any visible error or confirmation message. " +
      "Do not assume an error exists if none is displayed."
    );

    console.log("\n===== INVALID LOGIN RESULT =====");
    console.log(loginResult);

    // Step 6: Explore empty field validation
    console.log("\nStep 5: Exploring empty login validation...");

    await page.reload();

    await stagehand.act(
      "Without entering any email or password, click the Login button."
    );

    // Step 7: Observe empty field validation
    const emptyValidation = await stagehand.observe(
      "Inspect the login form after submitting it empty. " +
      "Identify any browser validation messages, field highlighting " +
      "or application error messages."
    );

    console.log("\n===== EMPTY FIELD VALIDATION =====");
    console.log(emptyValidation.data);

    console.log("\nLogin exploration completed!");

  } finally {
    await close();
  }
}

main().catch(console.error);
