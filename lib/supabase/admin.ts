import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { env } from "@/lib/env";

/** Service-role client — server-only, bypasses RLS. Never expose to the browser. */
export function createAdminClient() {
  if (!env.isSupabaseConfigured || !env.supabaseServiceRoleKey) {
    return null;
  }
  return createClient<Database>(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
