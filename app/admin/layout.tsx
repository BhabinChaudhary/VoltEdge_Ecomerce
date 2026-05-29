import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const metadata = {
  title: "Admin",
  robots: { index: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-background">
      <AdminSidebar />
      <div className="flex-1 overflow-auto p-6 lg:p-10">{children}</div>
    </div>
  );
}
