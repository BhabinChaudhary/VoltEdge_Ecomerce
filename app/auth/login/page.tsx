import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="gradient-mesh flex min-h-[80vh] items-center justify-center px-4 py-16">
      <Suspense fallback={<div className="h-96 w-full max-w-md animate-pulse rounded-3xl bg-muted" />}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
