import AuthPage from "@/components/AuthPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in to TypePulse",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
