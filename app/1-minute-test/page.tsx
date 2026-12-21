import type { Metadata } from "next";
import TypingTestClient from "../typing-test/typing-test-client";

export const metadata: Metadata = { title: "1 Minute Typing Test - Free WPM Test", description: "Take a free one-minute typing test and measure your WPM and accuracy.", alternates: { canonical: "/1-minute-test" } };

export default function OneMinuteTestPage() {
  return <TypingTestClient initialDuration={60} />;
}
