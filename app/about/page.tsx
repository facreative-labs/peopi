import Link from "next/link";
import { ArrowRight } from "lucide-react";
export const metadata = { title: "About" };
export default function About() {
  return (
    <article className="document">
      <h1>About Peopi</h1>
      <p>
        When you built the checkout, you know exactly where the guest link lives. Someone visiting
        for the first time has to find it. We’re building Peopi to help software teams spot gaps
        like this before a release.
      </p>
      <h2>Why use simulated shoppers?</h2>
      <p>
        A script that clicks the right button can tell you whether it works. A persona with a goal
        has to decide which button to click. The difference is useful when a team is deciding where
        to spend its research time.
      </p>
      <h2>Where people come in</h2>
      <p>
        AI personas can miss issues and make mistakes real customers wouldn’t make. A replay gives
        you a question to take into a usability session. Only your customers can tell you what they
        actually need.
      </p>
      <h2>What we’re building</h2>
      <p>
        We’re working toward a first release on February 15, 2027. Our plan is to run isolated
        browser sessions on Amazon ECS with AWS Fargate and EC2, using multimodal models on Amazon
        Bedrock to interpret screens and choose actions.
      </p>
      <Link className="button" href="/#demo">
        Explore the demo <ArrowRight size={18} />
      </Link>
    </article>
  );
}
