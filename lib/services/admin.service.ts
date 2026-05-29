import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

type Client = SupabaseClient<Database>;

export async function getAdminAnalytics(supabase: Client) {
  const [
    { count: productCount },
    { count: orderCount },
    { count: customerCount },
    { data: recentOrders },
    { data: lowStock },
    { data: revenueRows },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "customer"),
    supabase
      .from("orders")
      .select("id, order_number, total, status, created_at, profiles(email)")
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("products")
      .select("id, name, slug, stock_quantity, in_stock")
      .lte("stock_quantity", 5)
      .order("stock_quantity")
      .limit(10),
    supabase
      .from("orders")
      .select("total, created_at")
      .in("status", ["confirmed", "processing", "shipped", "delivered"]),
  ]);

  const totalRevenue = (revenueRows ?? []).reduce(
    (sum, o) => sum + Number(o.total),
    0
  );

  const last30Days = new Date();
  last30Days.setDate(last30Days.getDate() - 30);

  const revenue30d = (revenueRows ?? [])
    .filter((o) => new Date(o.created_at) >= last30Days)
    .reduce((sum, o) => sum + Number(o.total), 0);

  const salesByDay: Record<string, number> = {};
  for (const row of revenueRows ?? []) {
    const day = row.created_at.slice(0, 10);
    salesByDay[day] = (salesByDay[day] ?? 0) + Number(row.total);
  }

  const chartData = Object.entries(salesByDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([date, revenue]) => ({ date, revenue }));

  return {
    productCount: productCount ?? 0,
    orderCount: orderCount ?? 0,
    customerCount: customerCount ?? 0,
    totalRevenue,
    revenue30d,
    recentOrders: recentOrders ?? [],
    lowStock: lowStock ?? [],
    chartData,
  };
}

export async function listCustomers(supabase: Client) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) throw error;
  return data ?? [];
}

export async function listProductsAdmin(supabase: Client) {
  const { data, error } = await supabase
    .from("products")
    .select(`*, categories ( slug, name )`)
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}
