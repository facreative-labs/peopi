import { contact } from "@/lib/example";
export const metadata = { title: "Terms" };
export default function Terms() {
  return (
    <article className="document">
      <h1>Website terms</h1>
      <p>
        These terms apply to the Peopi preview website, its interactive demo and the sample report.
      </p>
      <h2>Using the preview</h2>
      <p>
        You may explore the demo and share links to these pages. Please respect others’ access to
        the site and avoid sending sensitive or confidential information in an early access request.
      </p>
      <h2>Illustrative results</h2>
      <p>
        The store, personas and outcomes are fictional. The report illustrates one way to explore a
        design question. Test your own product with actual users before relying on a finding.
      </p>
      <h2>Early access</h2>
      <p>
        Peopi is still in development. Features, pricing, usage limits and delivery dates may
        change. Joining the list is free and does not guarantee an invitation or start a
        subscription.
      </p>
      <h2>Questions</h2>
      <p>
        Contact us at <a href={"mailto:" + contact}>{contact}</a>.
      </p>
    </article>
  );
}
