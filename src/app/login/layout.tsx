import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | DigiWorld",
  description: "Log into DigiWorld to access your premium finance dashboard and insights.",
};

export default function LoginLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
