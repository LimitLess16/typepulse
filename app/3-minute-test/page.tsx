import type { Metadata } from "next";
import TypingTestClient from "../typing-test/typing-test-client";

export const metadata: Metadata = { title: "3 Minute Typing Test - Free Online WPM Test", description: "Take a free three-minute typing test to measure WPM, accuracy, mistakes, and sustained pace.", alternates: { canonical: "/3-minute-test" } };
export default function ThreeMinuteTestPage() { return <TypingTestClient initialDuration={180} />; }
