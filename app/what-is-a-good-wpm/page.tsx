import type { Metadata } from "next";
import { ResourcePage } from "@/components/ResourcePage";

export const metadata: Metadata = {
  title: "What Is a Good WPM? 20, 40, 60, 80, 100 WPM",
  description: "Find direct answers for 20, 40, 60, 80, 98, 100, and 120 WPM, plus how accuracy and context affect whether a score is good.",
  alternates: { canonical: "/what-is-a-good-wpm" },
};

export default function GoodWpmPage() {
  return (
    <ResourcePage
      eyebrow="WPM benchmarks"
      title="What Is a Good WPM?"
      description="A good WPM depends on the task, your experience, and accuracy. The scores below give practical context rather than a universal ranking."
      sections={[
        { heading: "Is 20 WPM good?", paragraphs: ["20 WPM is a reasonable starting point for a beginner. It shows that you can enter text, and it gives you a baseline for regular practice."] },
        { heading: "Is 40 WPM good?", paragraphs: ["40 WPM is useful for many everyday tasks such as email, schoolwork, and notes. If accuracy stays high, it is a productive pace."] },
        { heading: "Is 60 WPM good?", paragraphs: ["60 WPM is a strong practical typing speed for office, writing, and daily computing tasks. It is especially useful when paired with 95% or higher accuracy."] },
        { heading: "Is 80 WPM good?", paragraphs: ["80 WPM is fast for most users and can support high-volume writing or data entry. Consistency matters more than reaching 80 WPM in a short, rushed attempt."] },
        { heading: "Is 98 WPM good?", paragraphs: ["98 WPM is an advanced score for most typists and is generally faster than typical casual or professional averages. Accuracy should remain the deciding factor."] },
        { heading: "Is 100 WPM good?", paragraphs: ["Yes, 100 WPM is a very fast typing speed for everyday use. With strong accuracy, it represents highly practiced, consistent touch typing."] },
        { heading: "Is 120 WPM good?", paragraphs: ["120 WPM is an expert-level speed and is uncommon among the general population. It is not necessary for most school or office work."] },
      ]}
      faqs={[
        { question: "What is a good WPM for everyday work?", answer: "For many people, 40 to 60 WPM with high accuracy is a useful everyday range." },
        { question: "Should I prioritize WPM or accuracy?", answer: "Prioritize accuracy first. Once your results are consistent, gradually increase speed without creating frequent mistakes." },
      ]}
    />
  );
}
