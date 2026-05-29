import { formatPrice } from "@/lib/utils";
import type { OrderTotals, CheckoutLineItem } from "@/lib/payments/totals";
import type { ShippingAddress } from "@/types/payment";

export interface InvoiceData {
  orderNumber: string;
  issuedAt: string;
  customerEmail: string;
  customerName: string;
  shippingAddress: ShippingAddress | Record<string, unknown>;
  lines: CheckoutLineItem[];
  totals: OrderTotals;
  paymentStatus: string;
  stripeReceiptUrl?: string;
}

export function generateInvoiceHtml(data: InvoiceData): string {
  const address = data.shippingAddress as ShippingAddress;
  const addressLines = [
    address.fullName,
    address.line1,
    address.line2,
    `${address.city}, ${address.state} ${address.postalCode}`,
    address.country,
  ]
    .filter(Boolean)
    .join("<br />");

  const rows = data.lines
    .map(
      (line) => `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #e4e4e7;">${line.name}<br /><span style="color:#71717a;font-size:12px;">Qty ${line.quantity}</span></td>
      <td style="padding:12px 0;border-bottom:1px solid #e4e4e7;text-align:right;">${formatPrice(line.unitPrice * line.quantity)}</td>
    </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Invoice ${data.orderNumber} | VoltEdge</title>
  <style>
    body { font-family: system-ui, sans-serif; color: #0a0a0b; max-width: 720px; margin: 0 auto; padding: 40px 24px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; }
    .logo { font-size: 24px; font-weight: 700; color: #0066ff; }
    table { width: 100%; border-collapse: collapse; }
    .totals td { padding: 6px 0; }
    .totals .total { font-size: 18px; font-weight: 700; padding-top: 12px; }
    .badge { display: inline-block; background: #ecfdf5; color: #059669; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">VoltEdge</div>
      <p style="color:#71717a;margin:8px 0 0;">Premium Electrical Appliances</p>
    </div>
    <div style="text-align:right;">
      <p style="margin:0;font-weight:600;">Invoice</p>
      <p style="margin:4px 0 0;color:#71717a;">${data.orderNumber}</p>
      <p style="margin:4px 0 0;color:#71717a;font-size:13px;">${new Date(data.issuedAt).toLocaleDateString("en-US", { dateStyle: "long" })}</p>
      <p style="margin-top:12px;"><span class="badge">${data.paymentStatus}</span></p>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:32px;">
    <div>
      <p style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#71717a;margin:0 0 8px;">Bill to</p>
      <p style="margin:0;">${data.customerName}</p>
      <p style="margin:4px 0 0;color:#71717a;">${data.customerEmail}</p>
    </div>
    <div>
      <p style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#71717a;margin:0 0 8px;">Ship to</p>
      <p style="margin:0;line-height:1.6;">${addressLines}</p>
    </div>
  </div>

  <table>
    <thead>
      <tr style="text-align:left;color:#71717a;font-size:12px;text-transform:uppercase;">
        <th style="padding-bottom:12px;">Item</th>
        <th style="padding-bottom:12px;text-align:right;">Amount</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <table class="totals" style="margin-top:24px;max-width:280px;margin-left:auto;">
    <tr><td>Subtotal</td><td style="text-align:right;">${formatPrice(data.totals.subtotal)}</td></tr>
    <tr><td>Shipping</td><td style="text-align:right;">${data.totals.shipping === 0 ? "Free" : formatPrice(data.totals.shipping)}</td></tr>
    <tr><td>Tax</td><td style="text-align:right;">${formatPrice(data.totals.tax)}</td></tr>
    <tr class="total"><td>Total paid</td><td style="text-align:right;">${formatPrice(data.totals.total)}</td></tr>
  </table>

  ${data.stripeReceiptUrl ? `<p style="margin-top:32px;font-size:13px;color:#71717a;">Stripe receipt: <a href="${data.stripeReceiptUrl}">${data.stripeReceiptUrl}</a></p>` : ""}

  <p style="margin-top:48px;font-size:12px;color:#a1a1aa;text-align:center;">
    Thank you for shopping with VoltEdge. Questions? support@voltedge.com
  </p>
</body>
</html>`;
}
