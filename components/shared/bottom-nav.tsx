"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BarChart2, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Suspense } from "react";
import { Sidebar } from "@/components/shared/sidebar";

const navItems = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Reports", href: "/reports", icon: BarChart2 },
  { name: "Settings", href: "/settings", icon: Settings },
];

function BottomNavContent() {
  const pathname = usePathname();

  // Hide navigation on landing page and auth pages
  if (pathname === "/" || pathname.startsWith("/auth")) {
    return null;
  }

  const allowedRoutes = ["/dashboard", "/reports", "/settings"];
  const showMobileNav = allowedRoutes.includes(pathname);

  return (
    <>
      {/* Desktop Sidebar always visible on desktop across all pages */}
      <Sidebar />

      {/* Mobile Bottom Navigation Bar visible on top-level routes */}
      {showMobileNav && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border/40 py-2">
        <div className="grid grid-cols-3 max-w-md mx-auto font-medium">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href)) ||
              (item.href === "/dashboard" &&
                pathname.startsWith("/dashboard") &&
                pathname !== "/reports" &&
                pathname !== "/settings");
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "inline-flex flex-col items-center justify-center py-1 transition-colors",
                  isActive
                    ? "text-primary font-bold"
                    : "text-muted-foreground hover:text-foreground font-normal"
                )}
              >
                <Icon
                  className={cn(
                    "w-6 h-6 mb-1",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                />
                <span className="text-xs">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      )}
    </>
  );
}

export function BottomNav() {
  return (
    <Suspense fallback={null}>
      <BottomNavContent />
    </Suspense>
  );
}
