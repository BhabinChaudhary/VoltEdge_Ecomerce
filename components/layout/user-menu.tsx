"use client";

import Link from "next/link";
import { LogOut, Shield, User } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { env } from "@/lib/env";

export function UserMenu() {
  if (!env.isSupabaseConfigured) {
    return (
      <Link href="/dashboard" aria-label="Account">
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
        </Button>
      </Link>
    );
  }

  const { user, profile, loading, isAdmin, signOut } = useAuth();

  if (loading) {
    return (
      <Button variant="ghost" size="icon" disabled aria-label="Loading account">
        <User className="h-5 w-5 opacity-50" />
      </Button>
    );
  }

  if (!user) {
    return (
      <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
        <Link href="/auth/login">Sign in</Link>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      {isAdmin && (
        <Link href="/admin" aria-label="Admin dashboard">
          <Button variant="ghost" size="icon">
            <Shield className="h-5 w-5 text-primary" />
          </Button>
        </Link>
      )}
      <Link href="/dashboard" aria-label="Account">
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
        </Button>
      </Link>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => signOut()}
        aria-label="Sign out"
        title={profile?.email}
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  );
}
