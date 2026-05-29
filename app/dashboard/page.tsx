import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your VoltEdge orders, wishlist, and account settings.",
  robots: { index: false },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
