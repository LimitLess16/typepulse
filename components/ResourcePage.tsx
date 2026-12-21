import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SiteFooter } from "@/components/SiteFooter";

type Section = {
  heading: string;
  paragraphs: string[];
};

export function ResourcePage({
  eyebrow,
  title,
  description,
  sections,
  table,
  faqs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sections: Section[];
  table?: Array<{ label: string; value: string }>;
  faqs?: Array<{ question: string; answer: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <InfoPage eyebrow={eyebrow} title={title}>
        <p className="text-lg">{description}</p>
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-2 text-2xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        {table && (
          <section>
            <h2 className="mb-3 text-2xl font-bold">Typing speed comparison</h2>
            <div className="overflow-x-auto rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800">
              <table className="w-full text-left">
                <thead className="bg-slate-100 dark:bg-slate-800"><tr><th className="px-4 py-3">Typing level</th><th className="px-4 py-3">Typical WPM</th></tr></thead>
                <tbody>{table.map((row) => <tr key={row.label} className="border-t border-slate-200 dark:border-slate-800"><td className="px-4 py-3">{row.label}</td><td className="px-4 py-3">{row.value}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
        )}
        {faqs && (
          <section>
            <h2 className="mb-3 text-2xl font-bold">Frequently asked questions</h2>
            <div className="space-y-4">{faqs.map((faq) => <div key={faq.question}><h3 className="font-bold">{faq.question}</h3><p>{faq.answer}</p></div>)}</div>
          </section>
        )}
        <nav aria-label="Related typing resources" className="rounded-2xl bg-indigo-50 p-6 dark:bg-indigo-950/40">
          <h2 className="font-bold">Continue with TypePulse</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link className="font-semibold text-indigo-600 hover:underline" href="/typing-test">Free typing test</Link></li>
            <li><Link className="font-semibold text-indigo-600 hover:underline" href="/average-typing-speed">Average typing speed</Link></li>
            <li><Link className="font-semibold text-indigo-600 hover:underline" href="/what-is-a-good-wpm">What is a good WPM</Link></li>
            <li><Link className="font-semibold text-indigo-600 hover:underline" href="/how-to-improve-typing-speed">Improve typing speed</Link></li>
          </ul>
        </nav>
      </InfoPage>
      <SiteFooter />
    </main>
  );
}
