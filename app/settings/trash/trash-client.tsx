"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Inbox, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card as CardUI } from "@/components/ui/card";
import { ResponsiveModal } from "@/components/shared/responsive-modal";
import { restoreItems, permanentlyDeleteItems } from "@/app/actions/trash";

interface Deck {
  id: string;
  name: string;
  deleted_at: string;
}

interface Card {
  id: string;
  deck_id: string;
  front_content: string;
  back_content: string;
  deleted_at: string;
  decks?: { name: string };
}

export default function TrashClient({
  initialDecks,
  initialCards,
}: {
  initialDecks: Deck[];
  initialCards: Card[];
}) {
  const [loading, setLoading] = useState(false);
  const [expandedDecks, setExpandedDecks] = useState<Record<string, boolean>>({});
  
  // State for selections
  const [selectedDecks, setSelectedDecks] = useState<Set<string>>(new Set());
  const [selectedCards, setSelectedCards] = useState<Set<string>>(new Set());

  // State for modals
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedCardDetail, setSelectedCardDetail] = useState<Card | null>(null);

  // Group all deleted cards by their deck_id
  const cardsByDeck: Record<string, Card[]> = {};
  initialCards.forEach(card => {
    if (!cardsByDeck[card.deck_id]) {
      cardsByDeck[card.deck_id] = [];
    }
    cardsByDeck[card.deck_id].push(card);
  });

  // Create a combined list of deck groups to show.
  const deckGroups = new Map<string, { id: string; name: string; isDeckDeleted: boolean; cards: Card[] }>();

  // Add deleted decks
  initialDecks.forEach(deck => {
    deckGroups.set(deck.id, {
      id: deck.id,
      name: deck.name,
      isDeckDeleted: true,
      cards: cardsByDeck[deck.id] || [],
    });
  });

  // Add active decks that have deleted cards
  initialCards.forEach(card => {
    if (!deckGroups.has(card.deck_id)) {
      deckGroups.set(card.deck_id, {
        id: card.deck_id,
        name: card.decks?.name || "Unknown Deck",
        isDeckDeleted: false,
        cards: cardsByDeck[card.deck_id] || [],
      });
    }
  });

  const groups = Array.from(deckGroups.values());

  const toggleExpand = (deckId: string) => {
    setExpandedDecks(prev => ({ ...prev, [deckId]: !prev[deckId] }));
  };

  const handleDeckSelect = (deckId: string, isChecked: boolean, isDeckDeleted: boolean) => {
    const newSelectedDecks = new Set(selectedDecks);
    const newSelectedCards = new Set(selectedCards);

    if (isChecked) {
      if (isDeckDeleted) newSelectedDecks.add(deckId);
      // Select all child cards
      const group = deckGroups.get(deckId);
      group?.cards.forEach(card => newSelectedCards.add(card.id));
    } else {
      if (isDeckDeleted) newSelectedDecks.delete(deckId);
      // Unselect all child cards
      const group = deckGroups.get(deckId);
      group?.cards.forEach(card => newSelectedCards.delete(card.id));
    }

    setSelectedDecks(newSelectedDecks);
    setSelectedCards(newSelectedCards);
  };

  const handleCardSelect = (cardId: string, deckId: string, isChecked: boolean) => {
    const newSelectedCards = new Set(selectedCards);
    if (isChecked) {
      newSelectedCards.add(cardId);
    } else {
      newSelectedCards.delete(cardId);
      const newSelectedDecks = new Set(selectedDecks);
      newSelectedDecks.delete(deckId);
      setSelectedDecks(newSelectedDecks);
    }
    setSelectedCards(newSelectedCards);
  };

  const isDeckIndeterminate = (deckId: string, isDeckDeleted: boolean) => {
    const group = deckGroups.get(deckId);
    if (!group || group.cards.length === 0) return false;

    const selectedCount = group.cards.filter(c => selectedCards.has(c.id)).length;
    if (selectedDecks.has(deckId)) return false;
    
    return selectedCount > 0 && selectedCount < group.cards.length;
  };

  const isDeckChecked = (deckId: string, isDeckDeleted: boolean) => {
    if (isDeckDeleted && selectedDecks.has(deckId)) return true;
    const group = deckGroups.get(deckId);
    if (!group || group.cards.length === 0) return false;
    const selectedCount = group.cards.filter(c => selectedCards.has(c.id)).length;
    return selectedCount === group.cards.length;
  };

  const hasSelection = selectedDecks.size > 0 || selectedCards.size > 0;
  const totalSelectedCount = selectedDecks.size + selectedCards.size;

  const handleRestore = async () => {
    setLoading(true);
    await restoreItems(Array.from(selectedDecks), Array.from(selectedCards));
    setSelectedDecks(new Set());
    setSelectedCards(new Set());
    setLoading(false);
  };

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    setLoading(true);
    await permanentlyDeleteItems(Array.from(selectedDecks), Array.from(selectedCards));
    setSelectedDecks(new Set());
    setSelectedCards(new Set());
    setLoading(false);
    setShowDeleteConfirm(false);
  };

  if (groups.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 mt-12 bg-card rounded-2xl border border-dashed border-border text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Inbox className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-lg font-bold text-foreground">Trash is Empty</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
          No deleted decks or cards found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 2-Column Responsive Layout (Mobile: 1 column, Desktop: 2 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Column 1 (Left / Main): Deleted Decks & Cards List */}
        <div className="md:col-span-2 space-y-3">
          {groups.map(group => (
            <div key={group.id} className="bg-card border border-border/40 rounded-xl overflow-hidden shadow-none">
              <div className="flex items-center p-3 gap-3 hover:bg-muted/50 transition-colors">
                <Checkbox 
                  checked={
                    isDeckIndeterminate(group.id, group.isDeckDeleted)
                      ? "indeterminate"
                      : isDeckChecked(group.id, group.isDeckDeleted)
                  }
                  onCheckedChange={(checked) => handleDeckSelect(group.id, checked === true, group.isDeckDeleted)}
                  className="data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground"
                />
                <button 
                  onClick={() => toggleExpand(group.id)} 
                  className="flex flex-1 items-center gap-2 text-left"
                >
                  {expandedDecks[group.id] ? (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span className="font-semibold text-sm">
                    {group.name} 
                    {!group.isDeckDeleted && <span className="text-muted-foreground font-normal ml-1">(Active Deck)</span>}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                    {group.cards.length} cards
                  </span>
                </button>
              </div>

              {expandedDecks[group.id] && group.cards.length > 0 && (
                <div className="border-t border-border/40 bg-muted/20 pl-11 pr-3 py-2 space-y-2">
                  {group.cards.map(card => {
                    const plainText = card.front_content.replace(/<[^>]+>/g, '');
                    return (
                      <div 
                        key={card.id} 
                        className="flex items-center gap-3 cursor-pointer group/card"
                        onClick={() => setSelectedCardDetail(card)}
                      >
                        <div onClick={(e) => e.stopPropagation()}>
                          <Checkbox 
                            checked={selectedCards.has(card.id)}
                            onCheckedChange={(checked) => handleCardSelect(card.id, group.id, checked === true)}
                          />
                        </div>
                        <div className="flex-1 text-sm text-muted-foreground line-clamp-1 border border-border/40 bg-card px-3 py-2 rounded-lg group-hover/card:bg-muted/50 transition-colors">
                          {plainText || "Empty card"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Column 2 (Right, Desktop Only): Persistent Action Column */}
        <CardUI className="hidden md:block md:col-span-1 p-6 space-y-4 border border-border/40 bg-card rounded-2xl sticky top-6">
          <div>
            <h3 className="text-base font-bold text-foreground">Trash Actions</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Select items from the list to restore or permanently delete them.
            </p>
          </div>

          <div className="pt-2 border-t border-border/40 flex items-center justify-between text-sm">
            <span className="font-semibold text-muted-foreground">Selected Items:</span>
            <span className="font-bold text-foreground">{totalSelectedCount}</span>
          </div>

          <div className="pt-2 space-y-3">
            <Button
              className="w-full h-11 font-bold text-sm"
              variant="default"
              onClick={handleRestore}
              disabled={loading || !hasSelection}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Restore Selected
            </Button>
            <Button
              className="w-full h-11 font-bold text-sm"
              variant="destructive"
              onClick={handleDelete}
              disabled={loading || !hasSelection}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Permanently
            </Button>
          </div>
        </CardUI>
      </div>

      {/* Floating Action Bar (Mobile Only) */}
      {hasSelection && (
        <div className="md:hidden fixed bottom-20 left-0 right-0 z-50 px-4 pointer-events-none">
          <div className="bg-card border border-border rounded-xl p-3 flex gap-2 max-w-md mx-auto pointer-events-auto">
            <Button 
              className="flex-1 font-bold" 
              variant="default"
              onClick={handleRestore}
              disabled={loading}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Restore
            </Button>
            <Button 
              className="flex-1 font-bold" 
              variant="destructive"
              onClick={handleDelete}
              disabled={loading}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Permanently
            </Button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ResponsiveModal
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Confirm Delete"
        description={`Are you sure you want to permanently delete the selected items? This cannot be undone.`}
      >
        <div className="flex flex-col space-y-2 mt-4">
          <Button
            variant="destructive"
            className="w-full h-11 rounded-xl font-semibold text-sm"
            onClick={confirmDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete Permanently"}
          </Button>
          <Button
            variant="outline"
            className="w-full h-11 rounded-xl font-semibold text-sm border-transparent bg-secondary hover:bg-secondary/80"
            onClick={() => setShowDeleteConfirm(false)}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </ResponsiveModal>

      {/* Card Detail Modal */}
      <ResponsiveModal
        open={!!selectedCardDetail}
        onOpenChange={(open) => !open && setSelectedCardDetail(null)}
        title="Card Details"
      >
        {selectedCardDetail && (
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Front</h4>
              <div 
                className="prose prose-sm dark:prose-invert max-w-none bg-secondary/30 p-4 rounded-xl border border-border/40"
                dangerouslySetInnerHTML={{ __html: selectedCardDetail.front_content }}
              />
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Back</h4>
              <div 
                className="prose prose-sm dark:prose-invert max-w-none bg-secondary/30 p-4 rounded-xl border border-border/40"
                dangerouslySetInnerHTML={{ __html: selectedCardDetail.back_content }}
              />
            </div>
            <div className="pt-2">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setSelectedCardDetail(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </ResponsiveModal>
    </div>
  );
}
