import Link from "next/link";
import type { Metadata } from "next";
import TypingTestClient from "./typing-test/typing-test-client";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Free Typing Test – Check Your WPM & Accuracy | TypePulse",
  description: "Test your typing speed for free with TypePulse. Measure your WPM, accuracy, typing mistakes and improve your keyboard skills with online typing practice.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free Typing Test – Check Your WPM & Accuracy",
    description: "Take an immediately accessible free typing test and view live WPM and accuracy.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Typing Test – Check Your WPM & Accuracy",
    description: "Measure your typing speed and accuracy with TypePulse.",
  },
};

const faqs = [
  ["What is a typing speed test?", "A typing speed test measures how quickly and accurately you type a passage, usually in words per minute (WPM)."],
  ["How is WPM calculated?", "TypePulse divides the number of correctly typed characters by five, then divides by elapsed time in minutes."],
  ["Is TypePulse free?", "Yes. The test and practice tools are free; an account is optional for saving results."],
  ["How can I improve my typing speed?", "Practice regularly, keep a relaxed posture, use touch typing, and prioritize accuracy before speed."],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "TypePulse",
        url: "https://typepulse-umber.vercel.app/",
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "TypePulse Free Typing Speed Test",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://typepulse-umber.vercel.app/",
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }) }} />
      <TypingTestClient />
      <main className="bg-slate-50 px-6 pb-16 dark:bg-slate-950">
        <div className="mx-auto max-w-5xl space-y-10">
          <section className="grid gap-6 md:grid-cols-3" aria-label="Typing test benefits">
            {[
              ["Live WPM", "See your words-per-minute result update as you type."],
              ["Accuracy and mistakes", "Track correct characters and errors for every attempt."],
              ["Guest-friendly", "Start without an account; login is optional for saving results."],
            ].map(([title, copy]) => (
              <article key={title} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">{copy}</p>
              </article>
            ))}
          </section>
          <section>
            <h2 className="text-3xl font-bold">Understand and improve your typing speed</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-400">
              WPM measures words per minute using correctly typed characters. Accuracy shows the percentage of characters entered correctly. Use <Link className="font-semibold text-indigo-600 hover:underline" href="/average-typing-speed">our average typing speed guide</Link>, compare scores in <Link className="font-semibold text-indigo-600 hover:underline" href="/what-is-a-good-wpm">what is a good WPM</Link>, and follow <Link className="font-semibold text-indigo-600 hover:underline" href="/how-to-improve-typing-speed">our typing improvement plan</Link>.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {faqs.map(([question, answer]) => (
                <article key={question} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                  <h3 className="font-bold">{question}</h3>
                  <p className="mt-2 leading-6 text-slate-600 dark:text-slate-400">{answer}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
