"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getToken } from "../lib/auth";

export const useAuthGuard = () => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const publicRoutes = ["/admin/login", "/admin/register"];
    if (!getToken() && !publicRoutes.includes(pathname)) {
      router.push("/admin/login");
    }
  }, [router, pathname]);
};
