"use client";

import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isAdSensePage } from "@/lib/advertising";

type SiteLinkProps = ComponentPropsWithoutRef<"a"> & { href: string };

export default function SiteLink({ href, ...props }: SiteLinkProps) {
  const pathname = usePathname();
  const destination = href.split(/[?#]/, 1)[0];

  // Auto ads belongs to the current document. Crossing an editorial page
  // boundary loads a new document so its ad runtime cannot follow the scanner.
  if (
    destination.startsWith("/")
    && !destination.startsWith("//")
    && destination !== pathname
    && (isAdSensePage(pathname) || isAdSensePage(destination))
  ) {
    return <a href={href} {...props} />;
  }

  return <Link href={href} {...props} />;
}
