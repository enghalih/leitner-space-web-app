"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Bell, Globe, Trash2, CalendarDays, ChevronRight } from "lucide-react";
import { TopHeader } from "@/components/shared/top-header";
import { BottomNav } from "@/components/shared/bottom-nav";
import { Switch } from "@/components/ui/switch";
import { createClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load theme setting from Supabase user_settings if logged in
    async function loadUserSettings() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("user_settings")
          .select("theme")
          .eq("user_id", user.id)
          .single();

        if (data?.theme) {
          setTheme(data.theme);
        }
      }
    }
    loadUserSettings();
  }, [setTheme]);

  const toggleTheme = async () => {
    const current = resolvedTheme || theme || "light";
    const nextTheme = current === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    // Save to Supabase
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("user_settings").upsert(
          {
            user_id: user.id,
            theme: nextTheme,
          },
          { onConflict: "user_id" }
        );
      }
    } catch (e) {
      console.error("Failed to save theme setting to Supabase", e);
    }
  };

  const isDark = mounted && (resolvedTheme === "dark" || theme === "dark");

  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <TopHeader title="Settings" backHref="/dashboard" />

      <main className="p-4 max-w-3xl mx-auto space-y-3">
        {/* Theme */}
        <div 
          onClick={toggleTheme}
          className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/40 transition-colors select-none"
        >
          <div className="flex items-center space-x-3">
            {isDark ? (
              <Moon className="w-5 h-5 text-primary" />
            ) : (
              <Sun className="w-5 h-5 text-amber-500" />
            )}
            <span className="font-semibold text-sm">Theme</span>
          </div>
          <div className="flex items-center space-x-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full font-bold text-xs">
            {isDark ? (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Light</span>
              </>
            )}
          </div>
        </div>

        {/* Reminder */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Reminder</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="bg-primary text-primary-foreground px-3 py-1 rounded-md text-sm font-bold">
              08:00
            </div>
            <Switch defaultChecked />
          </div>
        </div>

        {/* Language */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Globe className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Language</span>
          </div>
          <div className="text-sm font-medium">
            English
          </div>
        </div>

        {/* Trash */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
          <div className="flex items-center space-x-3">
            <Trash2 className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Trash</span>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Additional Days */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
          <div className="flex items-center space-x-3">
            <CalendarDays className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Additional Days per box</span>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
