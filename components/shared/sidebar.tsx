"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers, BarChart2, Settings, Box } from "lucide-react";
import { LogoutButton } from "@/components/logout-button";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      href: "/dashboard",
      label: "Decks",
      icon: Layers,
    },
    {
      href: "/reports",
      label: "Reports",
      icon: BarChart2,
    },
    {
      href: "/settings",
      label: "Settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 fixed left-0 top-0 bottom-0 border-r border-border/40 bg-card p-6 z-40 justify-between">
      <div>
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground font-bold text-lg flex items-center justify-center">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-foreground leading-none">
              Leitner Space
            </h1>
            <span className="text-xs text-muted-foreground font-medium">
              Spaced Repetition
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname?.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Logout Action */}
      <div className="pt-4 border-t border-border/40">
        <LogoutButton
          variant="outline"
          className="w-full h-11 rounded-xl font-bold text-sm border-transparent bg-secondary/40 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors justify-center"
        >
          Logout
        </LogoutButton>
      </div>
    </aside>
  );
}
