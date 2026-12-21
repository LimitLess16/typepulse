import type { Metadata } from "next";
import TypingTestClient from "../typing-test/typing-test-client";

export const metadata: Metadata = { title: "2 Minute Typing Test - Free WPM Challenge", description: "Measure your typing speed and accuracy with a free two-minute typing challenge.", alternates: { canonical: "/2-minute-test" } };
export default function TwoMinuteTestPage() { return <TypingTestClient initialDuration={120} />; }
