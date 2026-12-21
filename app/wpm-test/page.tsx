import type { Metadata } from "next";
import TypingTestClient from "../typing-test/typing-test-client";

export const metadata: Metadata = { title: "WPM Test - Calculate Your Words Per Minute", description: "Use TypePulse to calculate your words per minute, accuracy, and typing mistakes online for free.", alternates: { canonical: "/wpm-test" } };
export default function WpmTestPage() { return <TypingTestClient />; }
