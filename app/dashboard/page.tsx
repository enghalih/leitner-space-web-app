"use client";

import { Plus, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeckCard } from "@/components/shared/deck-card";

// Dummy data for initial UI building
const DUMMY_DECKS = [
  { id: "1", name: "English Vocabulary", totalCards: 100, studyCount: 100, color: "#5570F1" },
  { id: "2", name: "English Vocabulary", totalCards: 100, studyCount: 100, color: "#5570F1" },
  { id: "3", name: "English Vocabulary", totalCards: 100, studyCount: 100, color: "#5570F1" },
];

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen bg-secondary/30 pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-background border-b border-border">
        <h1 className="text-xl font-bold flex items-center space-x-2">
          <span>Leitner Space</span>
        </h1>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 text-orange-500 bg-orange-500/10 px-2 py-1 rounded-full">
            <Flame className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold">5</span>
          </div>
          <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Main Content List */}
      <div className="p-4 space-y-4 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DUMMY_DECKS.map((deck) => (
            <DeckCard
              key={deck.id}
              id={deck.id}
              name={deck.name}
              totalCards={deck.totalCards}
              studyCount={deck.studyCount}
              color={deck.color}
            />
          ))}
        </div>
      </div>

      {/* Floating Study All Button */}
      <div className="fixed bottom-20 left-0 w-full px-4 z-40 pointer-events-none">
        <div className="max-w-3xl mx-auto flex justify-center">
          <Button 
            className="w-full max-w-md rounded-full h-12 shadow-lg pointer-events-auto text-base font-semibold"
            size="lg"
          >
            Study All (300)
          </Button>
        </div>
      </div>
    </div>
  );
}
