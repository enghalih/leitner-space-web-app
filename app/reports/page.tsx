"use client";

import { Flame, Layers, Target } from "lucide-react";
import { TopHeader } from "@/components/shared/top-header";
import { BottomNav } from "@/components/shared/bottom-nav";

const DUMMY_LEVELS = [
  { box: 1, percent: 100 },
  { box: 2, percent: 80 },
  { box: 3, percent: 85 },
  { box: 4, percent: 80 },
  { box: 5, percent: 90 },
  { box: 6, percent: 85 },
  { box: 7, percent: 90 },
];

const DUMMY_DECKS = [
  { id: "1", name: "English Vocabulary", progress: "50/100", percentage: 50 },
  { id: "2", name: "English Vocabulary", progress: "50/100", percentage: 50 },
  { id: "3", name: "English Vocabulary", progress: "50/100", percentage: 50 },
];

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <TopHeader title="Reports" backHref="/dashboard" />

      <main className="p-4 max-w-3xl mx-auto space-y-6">
        {/* Top Stats */}
        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Flame className="w-5 h-5" />
              <span className="font-semibold">Streak</span>
            </div>
            <div className="font-bold text-lg">
              10 <span className="text-sm text-muted-foreground font-normal">days</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Layers className="w-5 h-5" />
              <span className="font-semibold">Total Studied</span>
            </div>
            <div className="font-bold text-lg">
              1000 <span className="text-sm text-muted-foreground font-normal">cards</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Target className="w-5 h-5" />
              <span className="font-semibold">Accuracy</span>
            </div>
            <div className="font-bold text-lg">
              50%
            </div>
          </div>
        </div>

        {/* Chart */}
        <div>
          <h2 className="text-sm font-semibold mb-3">Leitner Box Distribution</h2>
          <div className="bg-card rounded-2xl shadow-sm border border-border p-4 pt-6">
            <div className="space-y-3">
              {DUMMY_LEVELS.map((level) => (
                <div key={level.box} className="flex items-center text-xs font-medium">
                  <span className="w-12 text-muted-foreground font-semibold">Box {level.box}</span>
                  <div className="flex-1 ml-2 relative flex items-center">
                    <div 
                      className="h-6 bg-primary/70 rounded-md transition-all duration-500"
                      style={{ width: `${level.percent}%` }}
                    />
                    <span className="ml-2 text-xs font-bold text-foreground">{level.percent}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deck Progress (Cards in Box 7) */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold mb-1">Deck Mastery (Box 7)</h2>
          {DUMMY_DECKS.map((deck, idx) => (
            <div key={idx} className="bg-card rounded-xl shadow-sm border border-border p-4 space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-sm">{deck.name}</h3>
                  <p className="text-xs text-muted-foreground">Completed: {deck.progress}</p>
                </div>
                <div className="font-bold text-sm text-primary">
                  {deck.percentage}%
                </div>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${deck.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
