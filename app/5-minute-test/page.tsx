import type { Metadata } from "next";
import TypingTestClient from "../typing-test/typing-test-client";

export const metadata: Metadata = { title: "5 Minute Typing Test - Check WPM and Accuracy", description: "Complete a free five-minute typing test for a clear measure of sustained typing speed and accuracy.", alternates: { canonical: "/5-minute-test" } };
export default function FiveMinuteTestPage() { return <TypingTestClient initialDuration={300} />; }
