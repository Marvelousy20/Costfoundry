import { ContactForm } from "@/components/contact/contact-form";
import { TextLink } from "@/components/ui/text-link";
import { contactEmail, officialEmail } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { contactPersistenceMode } from "@/lib/server/contact-store";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    `Send ${officialEmail} a general enquiry, a quote-review question, a budget-tracking question, or a note about support or partnerships.`,
  path: "/contact",
});

const expectations = [
  {
    title: "A reply uses the email you entered",
    text: "That reply is written to you directly. This page does not set a response time.",
  },
  {
    title: "A review still needs the documents",
    text: "An enquiry does not start a quote review, a budget-tracking engagement, or a charge. Send drawings and quotations from the document form when you want a proposal.",
  },
];

export default function ContactPage() {
  return (
    <section className="section tone-limestone">
      <div className="container grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h1 className="section-title mt-3">Tell us what you need.</h1>
          <p className="mt-4 text-[1.08rem]">
            Use this form for a question about a review, budget tracking, the website, or a partnership. For a proposal, the document form is the place to send a quotation and drawings.
          </p>
          <Suspense fallback={<p className="meta mt-8">Loading contact details…</p>}>
            <ContactIntro />
          </Suspense>
        </header>
        <div className="lg:col-span-7">
          <Suspense fallback={<p className="meta">Loading the form…</p>}>
            <ContactGate />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

async function ContactIntro() {
  await connection();
  const email = contactEmail() ?? officialEmail;
  const steps = [
    {
      title: `Your message is for ${email}`,
      text: "You receive a reference only after the enquiry is stored. If the save fails, the form keeps what you typed.",
    },
    ...expectations,
  ];
  return (
    <div className="mt-10">
      <h2 className="text-2xl">What happens next</h2>
      <ol className="m-0 mt-4 list-none p-0">
        {steps.map((item, index) => (
          <li key={item.title} className="border-t border-[var(--border)] py-4">
            <p className="meta m-0">{String(index + 1).padStart(2, "0")}</p>
            <p className="m-0 mt-2 font-display text-xl tracking-tight">{item.title}</p>
            <p className="m-0 mt-2 text-[var(--muted)]">{item.text}</p>
          </li>
        ))}
      </ol>
      {email ? (
        <p className="mt-6">
          You can also write to{" "}
          <a className="underline underline-offset-4" href={`mailto:${email}`}>
            {email}
          </a>
          .
        </p>
      ) : null}
      <div className="mt-6">
        <TextLink href="/start">Submit documents for review</TextLink>
      </div>
    </div>
  );
}

async function ContactGate() {
  await connection();
  const canSave = contactPersistenceMode() === "file";
  return (
    <>
      <ContactForm canSave={canSave} destination={contactEmail() ?? officialEmail} />
      <noscript>
        <p className="mt-4">Sending the form needs JavaScript.</p>
      </noscript>
    </>
  );
}
