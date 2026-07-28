"use client";

import { useState, useMemo } from "react";
import { Search, Upload, Download, Plus, Trash2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { TopHeader } from "@/components/shared/top-header";
import { FlashcardItem } from "@/components/shared/flashcard-item";
import { CardBottomSheet } from "./card-bottom-sheet";
import { ResponsiveModal } from "@/components/shared/responsive-modal";
import { Database } from "@/lib/database.types";
import { createCard, updateCard, deleteCards } from "@/app/actions/cards";
import { generateMockCards } from "@/app/actions/mock";

type Deck = Database["public"]["Tables"]["decks"]["Row"];
type Card = Database["public"]["Tables"]["cards"]["Row"];

interface DeckPageInteractiveProps {
  deck: Deck;
  initialCards: Card[];
}

export function DeckPageInteractive({
  deck,
  initialCards,
}: DeckPageInteractiveProps) {
  const [cards, setCards] = useState(initialCards);
  const [selectedCards, setSelectedCards] = useState<Record<string, boolean>>({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeBox, setActiveBox] = useState<number | null>(null);

  // Bottom Sheet State
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [sheetMode, setSheetMode] = useState<"create" | "edit">("create");
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  // Derived filtered cards
  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesSearch =
        card.front_content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.back_content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBox = activeBox === null || card.box_level === activeBox;
      return matchesSearch && matchesBox;
    });
  }, [cards, searchQuery, activeBox]);

  const totalCardsCount = cards.length;
  const reviewedCardsCount = cards.filter(
    (c) => c.last_reviewed_at !== null || c.box_level > 1
  ).length;
  const progressPercent =
    totalCardsCount > 0
      ? Math.round((reviewedCardsCount / totalCardsCount) * 100)
      : 100;

  const selectedCount = Object.values(selectedCards).filter(Boolean).length;
  const isAllSelected =
    filteredCards.length > 0 &&
    filteredCards.every((c) => selectedCards[c.id]);

  const toggleSelectAll = (checked: boolean) => {
    const updated: Record<string, boolean> = { ...selectedCards };
    filteredCards.forEach((c) => {
      updated[c.id] = checked;
    });
    setSelectedCards(updated);
  };

  const toggleSelect = (id: string, checked: boolean) => {
    setSelectedCards((prev) => ({ ...prev, [id]: checked }));
  };

  const handleDeleteSelected = async () => {
    setDeleting(true);
    const idsToDelete = Object.keys(selectedCards).filter(
      (id) => selectedCards[id]
    );
    const result = await deleteCards(idsToDelete, deck.id);

    setDeleting(false);
    if (!result.error) {
      setCards((prev) => prev.filter((c) => !idsToDelete.includes(c.id)));
      setSelectedCards({});
      setShowDeleteConfirm(false);
    } else {
      alert("Failed to delete cards");
    }
  };

  const handleOpenCreate = () => {
    setEditingCard(null);
    setSheetMode("create");
    setIsSheetOpen(true);
  };

  const handleOpenEdit = (card: Card) => {
    setEditingCard(card);
    setSheetMode("edit");
    setIsSheetOpen(true);
  };

  const handleSaveCard = async (front: string, back: string) => {
    if (sheetMode === "create") {
      const result = await createCard(deck.id, front, back);
      if (result.error) throw new Error(result.error);
      if (result.data) {
        setCards((prev) => [result.data as Card, ...prev]);
      }
    } else if (sheetMode === "edit" && editingCard) {
      const result = await updateCard(editingCard.id, deck.id, front, back);
      if (result.error) throw new Error(result.error);
      if (result.data) {
        setCards((prev) =>
          prev.map((c) => (c.id === editingCard.id ? (result.data as Card) : c))
        );
      }
    }
  };

  const handleGenerateMock = async () => {
    const res = await generateMockCards(deck.id);
    if (!res.error) {
      window.location.reload();
    } else {
      alert("Failed to generate mock data");
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-28 max-w-md mx-auto">
      {/* Top Header */}
      <TopHeader title={deck.name} backHref="/dashboard" />

      {/* Stats Badge & Action Buttons Row */}
      <div className="flex items-center justify-between gap-2 mb-6">
        {/* Progress & Card Count Badge (Commented out per request) */}
        {/* 
        <div className="bg-card rounded-full p-1 pr-4 border border-border/40 flex items-center gap-2">
          <div className="w-9 h-9 rounded-full border-2 border-primary text-primary font-bold text-xs flex items-center justify-center flex-shrink-0">
            {progressPercent}%
          </div>
          <div className="flex items-center gap-1 font-bold text-sm text-foreground">
            <Layers className="w-4 h-4 text-foreground" />
            <span>
              {reviewedCardsCount}/{totalCardsCount}
            </span>
          </div>
        </div>
        */}

        {/* Circular Action Buttons */}
        <div className="flex items-center gap-2 ml-auto">
          <Button
            type="button"
            variant="circle"
            title="Export / Share"
          >
            <Upload className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="circle"
            onClick={handleGenerateMock}
            title="Import / Generate Mock Data"
          >
            <Download className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="circle"
            onClick={handleOpenCreate}
            title="Add Card"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Filter Cards Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold text-foreground mb-2">Filter Cards</h2>

        {/* Search Input */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search Card"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card rounded-full border border-border/40 h-12 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:border-border"
          />
        </div>

        {/* Box Filter Badges (1..7) */}
        <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => {
            const isActive = activeBox === num;
            return (
              <Button
                key={num}
                type="button"
                variant={isActive ? "circleActive" : "circle"}
                onClick={() => setActiveBox(isActive ? null : num)}
              >
                {num}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Flashcards Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold text-foreground">
            Total Cards ({filteredCards.length})
          </p>
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-muted-foreground hover:text-foreground">
            <span>Select All</span>
            <Checkbox
              checked={isAllSelected}
              onCheckedChange={(checked) => toggleSelectAll(!!checked)}
              className="w-4 h-4 rounded"
            />
          </label>
        </div>

        {/* Cards List */}
        <div className="space-y-2">
          {filteredCards.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground text-sm border rounded-lg border-dashed border-border bg-card">
              No cards found.
            </div>
          ) : (
            filteredCards.map((card) => (
              <FlashcardItem
                key={card.id}
                id={card.id}
                frontContent={card.front_content}
                boxLevel={card.box_level}
                isSelected={!!selectedCards[card.id]}
                onSelect={(checked) => toggleSelect(card.id, checked)}
                onClick={() => handleOpenEdit(card)}
              />
            ))
          )}
        </div>
      </div>

      {/* Floating Delete Action Button */}
      {selectedCount > 0 && (
        <div className="fixed bottom-6 left-0 right-0 px-4 z-40">
          <div className="max-w-md mx-auto">
            <Button
              variant="destructive"
              className="w-full h-12 rounded-full text-base font-bold flex items-center justify-center gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => setShowDeleteConfirm(true)}
            >
              <Trash2 className="w-5 h-5" />
              <span>Delete ({selectedCount})</span>
            </Button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ResponsiveModal
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Confirm Delete"
        description={`Are you sure you want to delete ${selectedCount} selected card(s)? This action cannot be undone.`}
      >
        <div className="flex flex-col gap-2 pt-2">
          <Button
            variant="destructive"
            className="w-full text-base h-11"
            onClick={handleDeleteSelected}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
          <Button
            variant="outline"
            className="w-full text-base h-11"
            onClick={() => setShowDeleteConfirm(false)}
            disabled={deleting}
          >
            Cancel
          </Button>
        </div>
      </ResponsiveModal>

      {/* Card Form Bottom Sheet / Modal */}
      <CardBottomSheet
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        mode={sheetMode}
        initialFront={editingCard?.front_content}
        initialBack={editingCard?.back_content}
        onSave={handleSaveCard}
      />
    </div>
  );
}
