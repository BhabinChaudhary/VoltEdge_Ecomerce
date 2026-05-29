import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import { profileUpdateSchema } from "@/lib/validations/auth";

async function GET_handler() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;
  return jsonOk({ profile: auth.auth.profile });
}

async function PATCH_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = profileUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid profile data", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const { data, error } = await supabase
    .from("profiles")
    .update(parsed.data)
    .eq("id", auth.auth.userId)
    .select()
    .single();

  if (error) return jsonError(error.message, 500);
  return jsonOk({ profile: data });
}

export const GET = withRateLimit(GET_handler, "api/profile");
export const PATCH = withRateLimit(PATCH_handler, "api/profile");
