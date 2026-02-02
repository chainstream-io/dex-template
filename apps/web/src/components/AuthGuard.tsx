"use client";

import { PropsWithChildren } from "react";
import { redirect, usePathname } from "next/navigation";
import { useAuth } from "@chainstream/ui-base";

export function AuthGuard({ children }: PropsWithChildren) {
  const { status } = useAuth();
  const pathname = usePathname();

  if (status !== "authenticated") {
    redirect(`/auth?redirect=${encodeURIComponent(pathname)}`);
  }

  return <>{children}</>;
}
