import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Protected CMS dashboard for portfolio content, analytics, media, and chatbot knowledge.",
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminPage() {
  return (
    <section className="section-shell py-12 sm:py-20">
      <AdminDashboard />
    </section>
  );
}
