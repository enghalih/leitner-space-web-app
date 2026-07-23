"use client";

import { use } from "react";
import { ArrowLeftRight, Bell, Palette, Edit3, Trash2, ChevronRight } from "lucide-react";
import { TopHeader } from "@/components/shared/top-header";
import { Button } from "@/components/ui/button";

export default function BoxSettingsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);

  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <TopHeader title="Deck Settings" backHref={`/dashboard`} />

      <main className="p-4 max-w-3xl mx-auto space-y-3">
        {/* Cards Direction */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ArrowLeftRight className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Cards Direction</span>
          </div>
          <div className="text-sm font-medium flex items-center">
            F<ArrowLeftRight className="w-3 h-3 mx-1" />B
          </div>
        </div>

        {/* Color */}
        <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
          <div className="flex items-center space-x-3">
            <Palette className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Color</span>
          </div>
          <div className="w-5 h-5 rounded-full bg-destructive" />
        </div>

        {/* Actions */}
        <div className="pt-4 space-y-3">
          <Button variant="outline" className="w-full h-12 rounded-xl text-primary border-transparent bg-card shadow-sm hover:bg-muted font-semibold text-sm">
            <Edit3 className="w-4 h-4 mr-2" />
            Rename
          </Button>
          
          <Button variant="outline" className="w-full h-12 rounded-xl text-destructive border-transparent bg-card shadow-sm hover:bg-muted font-semibold text-sm">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </main>
    </div>
  );
}
