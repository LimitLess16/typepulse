import AuthPage from "@/components/AuthPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a TypePulse Account",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return <AuthPage mode="register" />;
}
