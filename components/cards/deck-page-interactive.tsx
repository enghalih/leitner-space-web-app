"use client";

import { useState, useMemo } from "react";
import { Search, Upload, Download, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { TopHeader } from "@/components/shared/top-header";
import { FlashcardItem } from "@/components/shared/flashcard-item";
import { CardBottomSheet } from "./card-bottom-sheet";
import { Database } from "@/lib/database.types";
import { createCard, updateCard, deleteCards } from "@/app/actions/cards";
import { generateMockCards } from "@/app/actions/mock";

type Deck = Database["public"]["Tables"]["decks"]["Row"];
type Card = Database["public"]["Tables"]["cards"]["Row"];

interface DeckPageInteractiveProps {
  deck: Deck;
  initialCards: Card[];
}

export function DeckPageInteractive({ deck, initialCards }: DeckPageInteractiveProps) {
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
    return cards.filter(card => {
      const matchesSearch = 
        card.front_content.toLowerCase().includes(searchQuery.toLowerCase()) || 
        card.back_content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBox = activeBox === null || card.box_level === activeBox;
      return matchesSearch && matchesBox;
    });
  }, [cards, searchQuery, activeBox]);

  const selectedCount = Object.values(selectedCards).filter(Boolean).length;
  const isAllSelected = filteredCards.length > 0 && filteredCards.every((c) => selectedCards[c.id]);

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
    const idsToDelete = Object.keys(selectedCards).filter(id => selectedCards[id]);
    const result = await deleteCards(idsToDelete, deck.id);
    
    setDeleting(false);
    if (!result.error) {
      setCards(prev => prev.filter(c => !idsToDelete.includes(c.id)));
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
        setCards(prev => [result.data as Card, ...prev]);
      }
    } else if (sheetMode === "edit" && editingCard) {
      const result = await updateCard(editingCard.id, deck.id, front, back);
      if (result.error) throw new Error(result.error);
      if (result.data) {
        setCards(prev => prev.map(c => c.id === editingCard.id ? (result.data as Card) : c));
      }
    }
  };

  const handleGenerateMock = async () => {
    const res = await generateMockCards(deck.id);
    if (!res.error) {
      window.location.reload(); // Quick refresh to load new cards
    } else {
      alert("Failed to generate mock data");
    }
  };

  const rightActions = (
    <div className="flex items-center space-x-1">
      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full" onClick={handleGenerateMock} title="Generate Mock Data">
        <Download className="w-5 h-5" />
        <span className="sr-only">Mock</span>
      </Button>
      <Button variant="ghost" size="icon" className="w-9 h-9 rounded-full" onClick={handleOpenCreate}>
        <Plus className="w-5 h-5" />
        <span className="sr-only">Add card</span>
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <TopHeader title={deck.name} backHref="/dashboard" rightNode={rightActions} />

      <div className="p-4 max-w-3xl mx-auto space-y-4">
        {/* Search */}
        <div>
          <h2 className="text-sm font-semibold mb-2">Filter Cards</h2>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search Card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary/40 border-transparent rounded-xl h-12 text-sm focus-visible:ring-1 focus-visible:border-border"
            />
          </div>
        </div>

        {/* Box Filter Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <Button
              key={num}
              variant={activeBox === num ? "default" : "secondary"}
              onClick={() => setActiveBox(activeBox === num ? null : num)}
              className={`w-10 h-10 rounded-full flex-shrink-0 text-sm font-bold transition-colors ${
                activeBox !== num ? "bg-secondary/60 text-foreground border border-border/40 hover:bg-secondary" : ""
              }`}
            >
              {num}
            </Button>
          ))}
        </div>

        {/* Cards Header & Select All */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-muted-foreground font-semibold">Total Cards ({filteredCards.length})</p>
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
          {filteredCards.length === 0 ? (
            <div className="col-span-full py-12 text-center text-muted-foreground text-sm border rounded-xl border-dashed">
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
            <div className="flex flex-col space-y-2 pt-2">
              <Button
                variant="destructive"
                className="w-full h-11 rounded-xl font-semibold text-sm"
                onClick={handleDeleteSelected}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete"}
              </Button>
              <Button
                variant="outline"
                className="w-full h-11 rounded-xl font-semibold text-sm border-transparent bg-secondary hover:bg-secondary/80"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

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
