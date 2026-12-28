import { contact } from "@/lib/example";
export const metadata = { title: "Privacy" };
export default function Privacy() {
  return (
    <article className="document">
      <h1>Privacy</h1>
      <p>This notice covers the Peopi website and early access requests.</p>
      <h2>Browsing and the demo</h2>
      <p>
        The demo uses fictional scenarios that run in your browser. We don’t record your screen or
        ask for access to a website. We don’t set advertising cookies or use third-party analytics
        on these pages.
      </p>
      <p>
        Our hosting provider, Vercel, may process technical details such as IP addresses, request
        times and browser information to deliver and protect the site. See{" "}
        <a href="https://vercel.com/legal/privacy-policy">Vercel’s privacy policy</a>.
      </p>
      <h2>Requesting an invitation</h2>
      <p>
        The email link opens your mail app. When you send a request, we receive your address, name
        if provided and message through our email provider. We use these details to manage early
        access, answer your questions and send invitations. Please leave out passwords and private
        customer information.
      </p>
      <h2>Updating your details</h2>
      <p>
        We keep early access requests while we manage invitations. To ask about your information,
        correct it or leave the list, write to <a href={"mailto:" + contact}>{contact}</a>.
      </p>
    </article>
  );
}
