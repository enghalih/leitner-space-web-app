"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  Moon,
  Sun,
  Trash2,
  CalendarDays,
  ChevronRight,
  User,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ResponsiveModal } from "@/components/shared/responsive-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { TopHeader } from "@/components/shared/top-header";
import { LogoutButton } from "@/components/logout-button";

export default function SettingsPage() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [intervals, setIntervals] = useState<number[]>([
    1, 2, 4, 8, 16, 32, 64,
  ]);
  const [isIntervalModalOpen, setIsIntervalModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setMounted(true);
    async function loadUserSettings() {
      // Check local storage for theme first
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme) {
        setTheme(storedTheme);
      }

      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("user_settings")
          .select("theme, leitner_intervals")
          .eq("user_id", user.id)
          .single();

        if (data) {
          if (data.theme && !storedTheme) {
            setTheme(data.theme);
            localStorage.setItem("theme", data.theme);
          }
          if (data.leitner_intervals && Array.isArray(data.leitner_intervals)) {
            setIntervals(data.leitner_intervals as number[]);
          }
        }
      }
    }
    loadUserSettings();
  }, [setTheme]);

  const toggleTheme = async () => {
    const current = resolvedTheme || theme || "light";
    const nextTheme = current === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (err) {
      console.error(err);
    }

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from("user_settings")
          .upsert(
            { user_id: user.id, theme: nextTheme },
            { onConflict: "user_id" },
          );
      }
    } catch (e) {
      console.error("Failed to save theme setting to Supabase", e);
    }
  };

  const handleIntervalChange = (index: number, value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num) && num > 0) {
      const newIntervals = [...intervals];
      newIntervals[index] = num;
      setIntervals(newIntervals);
    }
  };

  const addInterval = () => {
    setIntervals([...intervals, intervals[intervals.length - 1] * 2]);
  };

  const removeInterval = () => {
    if (intervals.length > 1) {
      setIntervals(intervals.slice(0, -1));
    }
  };

  const saveIntervals = async () => {
    setSaving(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from("user_settings")
          .upsert(
            { user_id: user.id, leitner_intervals: intervals },
            { onConflict: "user_id" },
          );
      }
      setIsIntervalModalOpen(false);
    } catch (e) {
      console.error("Failed to save intervals", e);
    } finally {
      setSaving(false);
    }
  };

  const isDark = mounted && (resolvedTheme === "dark" || theme === "dark");

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-28 md:ml-64 max-w-4xl flex flex-col justify-between">
      <div>
        <TopHeader title="Settings" backHref="/dashboard" />

        <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Profile */}
          <Link href="/settings/profile" className="block">
            <Card className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-foreground" />
                <span className="font-semibold text-base text-foreground">
                  Profile
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-foreground" />
            </Card>
          </Link>

          {/* Theme */}
          <Card
            onClick={toggleTheme}
            className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className="w-5 h-5 text-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
              <span className="font-semibold text-base text-foreground">
                Theme
              </span>
            </div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <span>{isDark ? "Dark" : "Light"}</span>
              <ChevronRight className="w-5 h-5 text-foreground" />
            </div>
          </Card>

          {/* Additional Days per Box */}
          <Card
            onClick={() => setIsIntervalModalOpen(true)}
            className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <CalendarDays className="w-5 h-5 text-foreground" />
              <span className="font-semibold text-base text-foreground">
                Additional Days per Box
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground" />
          </Card>

          {/* Trash */}
          <Link href="/settings/trash" className="block">
            <Card className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-foreground" />
                <span className="font-semibold text-base text-foreground">
                  Trash
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-foreground" />
            </Card>
          </Link>

          {/* Logout Button */}
          <div className="block md:col-span-2">
            <LogoutButton
              variant="outline"
              className="w-full h-12 rounded-xl font-bold text-base border-transparent bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors justify-between px-4"
            >
              Logout
            </LogoutButton>
          </div>
        </main>
      </div>

      {/* Intervals Modal */}
      <ResponsiveModal
        open={isIntervalModalOpen}
        onOpenChange={setIsIntervalModalOpen}
        title="Study Intervals"
        description="Set the number of days before a card in each box appears again."
      >
        <div className="space-y-4 mt-4">
          <div className="space-y-4 px-1">
            {intervals.map((days, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="w-16 text-sm font-semibold text-muted-foreground">
                  Box {index + 1}
                </span>
                <Input
                  type="number"
                  min="1"
                  value={days}
                  onChange={(e) => handleIntervalChange(index, e.target.value)}
                  className="w-24 text-center font-bold"
                />
                <span className="text-sm text-muted-foreground">days</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={removeInterval}
              disabled={intervals.length <= 1}
            >
              - Remove Box
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={addInterval}
              disabled={intervals.length >= 10}
            >
              + Add Box
            </Button>
          </div>

          <div className="pt-4 flex gap-2">
            <Button
              className="flex-1"
              variant="secondary"
              onClick={() => setIsIntervalModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={saveIntervals}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </ResponsiveModal>
    </div>
  );
}
