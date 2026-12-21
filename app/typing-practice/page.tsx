import type { Metadata } from "next";
import TypingTestClient from "../typing-test/typing-test-client";

export const metadata: Metadata = { title: "Free Typing Practice - Improve Speed and Accuracy", description: "Practice typing online with timed tests, varied passages, accuracy feedback, and difficulty levels.", alternates: { canonical: "/typing-practice" } };
export default function TypingPracticePage() { return <TypingTestClient />; }
