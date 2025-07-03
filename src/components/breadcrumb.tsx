"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ customTrail }: { customTrail?: { href: string; label: string }[] }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  // If a custom trail is provided (e.g., for detail pages), use it
  if (customTrail && customTrail.length > 0) {
    return (
      <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400 py-2" aria-label="Breadcrumb">
        {customTrail.map((item, idx) => (
          <span key={item.href} className="flex items-center">
            {idx > 0 && <ChevronRight className="mx-1 w-4 h-4" />}
            {idx < customTrail.length - 1 ? (
              <Link href={item.href} className="hover:underline text-blue-600 dark:text-blue-400">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-gray-900 dark:text-gray-100">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    );
  }

  // Default: build from path segments
  let path = "";
  return (
    <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400 py-2" aria-label="Breadcrumb">
      <span className="flex items-center">
        <Link href="/" className="hover:underline text-blue-600 dark:text-blue-400">Home</Link>
      </span>
      {segments.map((seg, idx) => {
        path += `/${seg}`;
        const isLast = idx === segments.length - 1;
        // Capitalize and prettify segment
        let label = seg.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
        // For dynamic segments like [id], show 'Detail' or similar
        if (seg.match(/^\[.*\]$/)) label = "Detail";
        return (
          <span key={path} className="flex items-center">
            <ChevronRight className="mx-1 w-4 h-4" />
            {isLast ? (
              <span className="font-medium text-gray-900 dark:text-gray-100">{label}</span>
            ) : (
              <Link href={path} className="hover:underline text-blue-600 dark:text-blue-400">{label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
} 