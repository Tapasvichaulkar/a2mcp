
"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/utils/navbar";
import Footer from "@/components/utils/footer";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAdminPage =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/admin-dashboard" ||
    pathname.startsWith("/admin-dashboard/");

  return (
    <>
      {!isAdminPage && <Navbar />}

      {children}

      {!isAdminPage && <Footer />}
    </>
  );
}
