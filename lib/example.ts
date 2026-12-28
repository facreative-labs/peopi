export const personas = [
  {
    name: "Mia",
    role: "First-time shopper",
    face: "coral",
    habit: "Mia looks for familiar labels and avoids creating accounts for a single purchase.",
    steps: [
      "I want the tote. I’ll add one to my bag.",
      "There’s one item in my bag. I’ll check out.",
      "I see a sign-in form. Do I need an account?",
      "I’ll go back to my bag. I haven't bought anything yet.",
    ],
    finding: "Mia returned to the bag",
    evidence:
      "She reached the sign-in form, missed the guest link and went back without starting delivery.",
    result: "Blocked",
  },
  {
    name: "Leo",
    role: "Frequent buyer",
    face: "violet",
    habit: "Leo moves quickly and knows where online shops tend to put their guest checkout links.",
    steps: [
      "One tote is enough. I’ll add it to my bag.",
      "The price looks right. I’ll go to checkout.",
      "I’ll check under the sign-in button for a guest option.",
      "I can enter my delivery address without signing in.",
    ],
    finding: "Leo found the guest link",
    evidence:
      "He looked below the sign-in button and reached delivery as a guest. The link worked once he found it.",
    result: "Completed",
  },
  {
    name: "Jules",
    role: "Privacy-conscious buyer",
    face: "mint",
    habit: "Jules checks why a store needs personal details before sharing an email address.",
    steps: [
      "I’ll add the tote and see what details the store needs.",
      "I’m ready to check out, but I don’t want to register.",
      "The store wants my email. Will that create an account?",
      "I’m stopping here. I can’t tell if registration is optional.",
    ],
    finding: "Jules stopped at sign-in",
    evidence:
      "The sign-in heading suggested an account was required. Jules stopped before entering an email.",
    result: "Blocked",
  },
] as const;

export const stages = ["Product page", "Shopping bag", "Sign in"] as const;
export const contact = "hello@peopi.com";
export const invite =
  "mailto:" +
  contact +
  "?subject=" +
  encodeURIComponent("Peopi early access") +
  "&body=" +
  encodeURIComponent(
    "Hi Peopi,\n\nPlease add me to the early access list.\n\nThe flow I’d like to test is ",
  );
