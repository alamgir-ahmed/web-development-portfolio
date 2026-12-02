import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask Kestrel & Key Global Homes about a property, a destination or the rules for foreign buyers.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-site px-5 pt-10 sm:px-8 lg:pt-14">
      <div className="grid gap-12 lg:grid-cols-[1fr_28rem]">
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sea">Contact</p>
          <h1 className="mt-3 text-4xl sm:text-5xl">Talk to our team</h1>
          <p className="mt-4 text-lg text-slate">
            Ask about a home, a destination or what foreigners can buy. We aim to reply within one working day.
          </p>
          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.14em] text-slate">Email</dt>
              <dd className="mt-1 text-lg">
                <a href={`mailto:${site.email}`} className="font-semibold text-terracotta underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.14em] text-slate">Office hours</dt>
              <dd className="mt-1 text-lg">Monday to Friday, 9am–6pm (Malaysia time, GMT+8)</dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.14em] text-slate">Viewings</dt>
              <dd className="mt-1 text-lg">In person with local agents, or by live video call from anywhere.</dd>
            </div>
          </dl>
          <p className="mt-10 rounded-xl bg-sand p-4 text-sm text-ink/90">
            <strong>Conceptual project:</strong> this is a fictional business created for a portfolio case study. The email address uses a
            reserved example domain, and the form below checks your details but does not send them anywhere.
          </p>
        </div>
        <section aria-labelledby="form-heading" className="rounded-card bg-white p-6 shadow-soft ring-1 ring-line/60 sm:p-8">
          <h2 id="form-heading" className="text-2xl">
            Send us a message
          </h2>
          <div className="mt-5">
            <EnquiryForm defaultTopic="other" submitLabel="Send message" />
          </div>
        </section>
      </div>
    </div>
  );
}
