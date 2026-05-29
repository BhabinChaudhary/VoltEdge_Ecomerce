import { requireAdmin } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import { getAdminAnalytics } from "@/lib/services/admin.service";

async function GET_handler() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const analytics = await getAdminAnalytics(supabase);
    return jsonOk(analytics);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load analytics", 500);
  }
}

export const GET = withRateLimit(GET_handler, "api/admin/analytics");
