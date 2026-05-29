import { requireAdmin } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import { listCustomers } from "@/lib/services/admin.service";

async function GET_handler() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const customers = await listCustomers(supabase);
    return jsonOk({ customers });
  } catch (e) {
    return jsonError(
      e instanceof Error ? e.message : "Failed to load customers",
      500
    );
  }
}

export const GET = withRateLimit(GET_handler, "api/admin/customers");
