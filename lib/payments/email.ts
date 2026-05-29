import { generateInvoiceHtml, type InvoiceData } from "@/lib/payments/invoice";

/**
 * Order confirmation email dispatcher.
 * Wire to Resend, SendGrid, or AWS SES in production.
 */
export async function sendOrderConfirmationEmail(data: InvoiceData) {
  const html = generateInvoiceHtml(data);
  const subject = `Order confirmed — ${data.orderNumber} | VoltEdge`;

  if (process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM,
          to: data.customerEmail,
          subject,
          html,
        }),
      });
      if (!res.ok) {
        const err = await res.text();
        console.error("[email] Resend failed:", err);
      }
      return { sent: res.ok, provider: "resend" };
    } catch (e) {
      console.error("[email] Resend error:", e);
    }
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[email] Order confirmation (dev mode)", {
      to: data.customerEmail,
      subject,
      orderNumber: data.orderNumber,
    });
  }

  return { sent: false, provider: "log", html };
}

export async function sendPaymentFailedEmail(params: {
  email: string;
  orderNumber?: string;
  retryUrl: string;
}) {
  const subject = `Payment incomplete — VoltEdge`;
  const html = `<p>Your payment for order ${params.orderNumber ?? ""} was not completed.</p><p><a href="${params.retryUrl}">Return to checkout</a> to try again.</p>`;

  if (process.env.NODE_ENV === "development") {
    console.info("[email] Payment failed notice", params);
  }

  return { sent: false, subject, html };
}
