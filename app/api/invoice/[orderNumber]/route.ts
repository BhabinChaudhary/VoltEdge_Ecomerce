import { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOrderByNumber, buildLinesFromOrderItems } from "@/lib/services/orders.service";
import { generateInvoiceHtml } from "@/lib/payments/invoice";
import { calculateOrderTotals } from "@/lib/payments/totals";
import type { ShippingAddress } from "@/types/payment";

interface RouteContext {
  params: Promise<{ orderNumber: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { orderNumber } = await context.params;
  const supabase = createAdminClient();

  if (!supabase) {
    return new Response("Database not configured", { status: 503 });
  }

  const order = await getOrderByNumber(
    supabase,
    decodeURIComponent(orderNumber)
  );
  if (!order) {
    return new Response("Invoice not found", { status: 404 });
  }

  const orderRow = order as {
    id: string;
    order_number: string;
    created_at: string;
    subtotal: number;
    tax: number;
    shipping: number;
    total: number;
    shipping_address: unknown;
    payments?: { status: string }[] | null;
  };

  const lines = await buildLinesFromOrderItems(supabase, orderRow.id);
  const totals = calculateOrderTotals(lines);
  const payment = Array.isArray(orderRow.payments)
    ? orderRow.payments[0]
    : null;

  const html = generateInvoiceHtml({
    orderNumber: orderRow.order_number,
    issuedAt: orderRow.created_at,
    customerEmail:
      (orderRow.shipping_address as ShippingAddress & { email?: string })
        ?.email ?? "customer@voltedge.com",
    customerName:
      (orderRow.shipping_address as ShippingAddress)?.fullName ?? "Customer",
    shippingAddress: orderRow.shipping_address as ShippingAddress,
    lines,
    totals: {
      subtotal: Number(orderRow.subtotal),
      tax: Number(orderRow.tax),
      shipping: Number(orderRow.shipping),
      total: Number(orderRow.total),
      lineItems: lines,
    },
    paymentStatus:
      payment?.status === "captured" ? "Paid" : (payment?.status ?? "Pending"),
  });

  const download = request.nextUrl.searchParams.get("download") === "1";

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      ...(download
        ? {
            "Content-Disposition": `attachment; filename="invoice-${orderRow.order_number}.html"`,
          }
        : {}),
    },
  });
}
