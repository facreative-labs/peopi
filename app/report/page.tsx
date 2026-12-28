import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Avatar } from "@/components/characters";
import { personas } from "@/lib/example";
export const metadata = { title: "Guest checkout · Sample usability report" };
export default function Report() {
  return (
    <article className="document report">
      <Link className="textlink" href="/#demo">
        <ArrowLeft size={18} /> Back to replay
      </Link>
      <h1>Guest checkout</h1>
      <p>
        Sample usability report for Goodform, a fictional store. These three scripted journeys
        illustrate what to look for in a replay.
      </p>
      <aside>
        <h2>Two personas missed guest checkout</h2>
        <p>
          The sign-in form took up most of the screen. The only route past it was a small link under
          the primary button.
        </p>
      </aside>
      <h2>What happened</h2>
      {personas.map((p) => (
        <section key={p.name}>
          <Avatar face={p.face} />
          <div>
            <h3>{p.finding}</h3>
            <p>{p.evidence}</p>
          </div>
        </section>
      ))}
      <h2>What to try</h2>
      <p>
        Move “Continue as guest” above the email field. Keep “Sign in” next to it as a separate
        choice. Repeat the task and compare the first clicks at checkout.
      </p>
      <h2>What to verify with people</h2>
      <p>
        Ask first-time customers whether they expect an account to be created. These simulations can
        suggest a usability issue but cannot estimate a real conversion rate.
      </p>
      <Link href="/#personas" className="button">
        Compare personas <ArrowUpRight size={19} />
      </Link>
    </article>
  );
}
