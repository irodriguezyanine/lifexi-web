import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminShell } from "@/components/admin/shell";
import "./admin.css";

export const metadata: Metadata = {
  title: "Administración · LIFEXI",
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense
      fallback={
        <div className="adm">
          <div className="adm-skel" aria-busy="true">
            <div className="adm-skel-line lg" />
            <div className="adm-skel-card" />
            <div className="adm-skel-card" />
          </div>
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
