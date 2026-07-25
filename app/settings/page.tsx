"use client";
import Link from "next/link";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Trash2, CalendarDays, ChevronRight } from "lucide-react";
import { TopHeader } from "@/components/shared/top-header";
import { BottomNav } from "@/components/shared/bottom-nav";
import { createClient } from "@/lib/supabase/client";
import { ResponsiveModal } from "@/components/shared/responsive-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [intervals, setIntervals] = useState<number[]>([1, 2, 4, 8, 16, 32, 64]);
  const [isIntervalModalOpen, setIsIntervalModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setMounted(true);
    async function loadUserSettings() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("user_settings")
          .select("theme, leitner_intervals")
          .eq("user_id", user.id)
          .single();

        if (data) {
          if (data.theme) setTheme(data.theme);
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
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("user_settings").upsert(
          { user_id: user.id, theme: nextTheme },
          { onConflict: "user_id" }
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
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("user_settings").upsert(
          { user_id: user.id, leitner_intervals: intervals },
          { onConflict: "user_id" }
        );
      }
      setIsIntervalModalOpen(false);
      // Could show a success toast here
    } catch (e) {
      console.error("Failed to save intervals", e);
    } finally {
      setSaving(false);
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

        {/* Reminder (Hidden for now as requested) */}
        {/* <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between">
          ...
        </div> */}

        {/* Trash */}
        <Link href="/settings/trash">
          <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center space-x-3">
              <Trash2 className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold text-sm">Trash</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Link>

        {/* Additional Days (Leitner Intervals) */}
        <div 
          onClick={() => setIsIntervalModalOpen(true)}
          className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <CalendarDays className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Additional Days per Box</span>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </main>

      {/* Intervals Modal */}
      <ResponsiveModal
        open={isIntervalModalOpen}
        onOpenChange={setIsIntervalModalOpen}
        title="Study Intervals"
        description="Set the number of days before a card in each box appears again."
      >
        <div className="space-y-4 mt-4">
          <div className="max-h-60 overflow-y-auto space-y-3 px-1">
            {intervals.map((days, index) => (
              <div key={index} className="flex items-center space-x-3">
                <span className="w-16 text-sm font-semibold text-muted-foreground">Box {index + 1}</span>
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
            <Button variant="outline" size="sm" onClick={removeInterval} disabled={intervals.length <= 1}>
              - Remove Box
            </Button>
            <Button variant="outline" size="sm" onClick={addInterval} disabled={intervals.length >= 10}>
              + Add Box
            </Button>
          </div>

          <div className="pt-4 flex space-x-2">
            <Button className="flex-1" variant="secondary" onClick={() => setIsIntervalModalOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={saveIntervals} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </ResponsiveModal>

      <BottomNav />
    </div>
  );
}
