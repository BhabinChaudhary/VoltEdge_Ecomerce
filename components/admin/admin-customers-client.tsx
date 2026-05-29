"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { apiFetch } from "@/lib/api/client-fetch";
import { Skeleton } from "@/components/ui/skeleton";
import type { Profile } from "@/types/database";

export function AdminCustomersClient() {
  const [customers, setCustomers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ customers: Profile[] }>("/api/admin/customers").then((res) => {
      if (res.success) setCustomers(res.data.customers);
      setLoading(false);
    });
  }, []);

  if (loading) return <Skeleton className="h-64 w-full rounded-2xl" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Customer management</h1>
      <div className="grid gap-3">
        {customers.map((c) => (
          <div
            key={c.id}
            className="glass-card flex items-center gap-4 rounded-2xl p-4"
          >
            <Avatar>
              <AvatarFallback className="bg-primary/10 text-primary">
                {(c.full_name ?? c.email).slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{c.full_name || "—"}</p>
              <p className="truncate text-sm text-muted-foreground">{c.email}</p>
            </div>
            <span className="rounded-full bg-muted px-3 py-1 text-xs capitalize">
              {c.role}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(c.created_at).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
