"use client";

import { use, useState } from "react";
import { Search, Upload, Download, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { TopHeader } from "@/components/shared/top-header";
import { FlashcardItem } from "@/components/shared/flashcard-item";

const DUMMY_CARDS = [
  { id: "1", front: "manusia adalah hewan berpikir yang mampu memecahkan masalah kompleks", box: 1 },
  { id: "2", front: "manusia adalah hewan berpikir yang mampu memecahkan masalah kompleks", box: 2 },
  { id: "3", front: "manusia adalah hewan berpikir yang mampu memecahkan masalah kompleks", box: 3 },
  { id: "4", front: "manusia adalah hewan berpikir yang mampu memecahkan masalah", box: 1 },
  { id: "5", front: "hewan berpikir yang mampu", box: 2 },
];

export default function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [cards, setCards] = useState(DUMMY_CARDS);
  const [selectedCards, setSelectedCards] = useState<Record<string, boolean>>({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const selectedCount = Object.values(selectedCards).filter(Boolean).length;
  const isAllSelected = cards.length > 0 && cards.every((c) => selectedCards[c.id]);

  const toggleSelectAll = (checked: boolean) => {
    const updated: Record<string, boolean> = {};
    if (checked) {
      cards.forEach((c) => (updated[c.id] = true));
    }
    setSelectedCards(updated);
  };

  const toggleSelect = (id: string, checked: boolean) => {
    setSelectedCards((prev) => ({ ...prev, [id]: checked }));
  };

  const handleDeleteSelected = () => {
    const remaining = cards.filter((c) => !selectedCards[c.id]);
    setCards(remaining);
    setSelectedCards({});
    setShowDeleteConfirm(false);
  };

  const rightActions = (
    <div className="flex items-center space-x-1">
      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full">
        <Upload className="w-5 h-5" />
        <span className="sr-only">Upload</span>
      </Button>
      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full">
        <Download className="w-5 h-5" />
        <span className="sr-only">Download</span>
      </Button>
      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full">
        <Plus className="w-5 h-5" />
        <span className="sr-only">Add card</span>
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <TopHeader title="English Vocabulary" backHref="/dashboard" rightNode={rightActions} />

      <div className="p-4 max-w-3xl mx-auto space-y-4">
        {/* Search */}
        <div>
          <h2 className="text-sm font-semibold mb-2">Filter Cards</h2>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search Card"
              className="pl-10 bg-secondary/40 border-transparent rounded-xl h-12 text-sm focus-visible:ring-1 focus-visible:border-border"
            />
          </div>
        </div>

        {/* Box Filter Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <Button
              key={num}
              variant={num === 1 ? "default" : "secondary"}
              className={`w-10 h-10 rounded-full flex-shrink-0 text-sm font-bold ${
                num !== 1 ? "bg-secondary/60 text-foreground border border-border/40" : ""
              }`}
            >
              {num}
            </Button>
          ))}
        </div>

        {/* Cards Header & Select All */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground font-semibold">Total Cards ({cards.length})</p>
          <label className="flex items-center space-x-2 cursor-pointer text-xs font-semibold text-muted-foreground hover:text-foreground">
            <span>Select All</span>
            <Checkbox
              checked={isAllSelected}
              onCheckedChange={(checked) => toggleSelectAll(!!checked)}
              className="w-4 h-4 rounded"
            />
          </label>
        </div>

        {/* Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {cards.map((card) => (
            <FlashcardItem
              key={card.id}
              id={card.id}
              frontContent={card.front}
              boxLevel={card.box}
              isSelected={!!selectedCards[card.id]}
              onSelect={(checked) => toggleSelect(card.id, checked)}
            />
          ))}
        </div>
      </div>

      {/* Floating Action Button: Delete Selected */}
      {selectedCount > 0 && (
        <div className="fixed bottom-6 left-0 w-full px-4 z-40">
          <div className="max-w-md mx-auto">
            <Button
              variant="destructive"
              className="w-full h-14 rounded-2xl shadow-lg text-base font-bold flex items-center justify-center space-x-2"
              onClick={() => setShowDeleteConfirm(true)}
            >
              <Trash2 className="w-5 h-5" />
              <span>Delete ({selectedCount})</span>
            </Button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card text-card-foreground rounded-2xl border border-border p-6 max-w-sm w-full space-y-4 shadow-xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold">Confirm Delete</h3>
            <p className="text-sm text-muted-foreground">
              Are you sure you want to delete {selectedCount} selected card(s)? This action cannot be undone.
            </p>
            <div className="flex space-x-3 pt-2">
              <Button
                variant="outline"
                className="flex-1 h-11 rounded-xl font-semibold text-sm"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="flex-1 h-11 rounded-xl font-semibold text-sm"
                onClick={handleDeleteSelected}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
