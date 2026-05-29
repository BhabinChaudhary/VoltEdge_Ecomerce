import { NextResponse } from "next/server";
import { getSessionUser, getProfile } from "@/lib/auth/session";
import type { Profile } from "@/types/database";

export type AuthContext = {
  userId: string;
  email: string;
  profile: Profile;
};

export async function requireAuth(): Promise<
  { ok: true; auth: AuthContext } | { ok: false; response: NextResponse }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const profile = await getProfile(user.id);
  if (!profile) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Profile not found" },
        { status: 404 }
      ),
    };
  }

  return {
    ok: true,
    auth: {
      userId: user.id,
      email: user.email ?? profile.email,
      profile,
    },
  };
}

export async function requireAdmin(): Promise<
  { ok: true; auth: AuthContext } | { ok: false; response: NextResponse }
> {
  const result = await requireAuth();
  if (!result.ok) return result;

  if (result.auth.profile.role !== "admin") {
    return {
      ok: false,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return result;
}
