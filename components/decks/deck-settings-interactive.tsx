"use client";

import { useState } from "react";
import { ArrowLeftRight, Palette, Edit3, Trash2 } from "lucide-react";
import { TopHeader } from "@/components/shared/top-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { updateDeck } from "@/app/actions/decks";
import { RenameDeckModal } from "./rename-deck-modal";
import { DeleteDeckModal } from "./delete-deck-modal";
import { Database } from "@/lib/database.types";

type Deck = Database["public"]["Tables"]["decks"]["Row"];

interface DeckSettingsInteractiveProps {
  deck: Deck;
}

const PRESET_COLORS = [
  "#5570F1", "#22C55E", "#EF4444", "#EAB308", "#8B5CF6", "#EC4899", 
  "#F97316", "#14B8A6", "#06B6D4", "#64748B"
];

export function DeckSettingsInteractive({ deck }: DeckSettingsInteractiveProps) {
  const [direction, setDirection] = useState(deck.cards_direction || "f2b");
  const [color, setColor] = useState(deck.color || "#5570F1");
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isColorModalOpen, setIsColorModalOpen] = useState(false);

  const handleUpdateDirection = async (newDir: "f2b" | "b2f" | "acak") => {
    setDirection(newDir);
    const formData = new FormData();
    formData.append("cards_direction", newDir);
    await updateDeck(deck.id, formData);
  };

  const handleUpdateColor = async (newColor: string) => {
    setColor(newColor);
    setIsColorModalOpen(false);
    const formData = new FormData();
    formData.append("color", newColor);
    await updateDeck(deck.id, formData);
  };

  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <TopHeader title="Deck Settings" backHref={`/dashboard`} />

      <main className="p-4 max-w-3xl mx-auto space-y-3">
        {/* Cards Direction */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center space-x-3">
                <ArrowLeftRight className="w-5 h-5 text-muted-foreground" />
                <span className="font-semibold text-sm">Cards Direction</span>
              </div>
              <div className="text-sm font-medium flex items-center">
                {direction === "f2b" && (
                  <>F<ArrowLeftRight className="w-3 h-3 mx-1" />B</>
                )}
                {direction === "b2f" && (
                  <>B<ArrowLeftRight className="w-3 h-3 mx-1" />F</>
                )}
                {direction === "acak" && (
                  <span>Random</span>
                )}
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 rounded-xl">
            <DropdownMenuItem onClick={() => handleUpdateDirection("f2b")}>
              Front to Back (F ⇄ B)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleUpdateDirection("b2f")}>
              Back to Front (B ⇄ F)
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleUpdateDirection("acak")}>
              Random
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Color */}
        <div 
          className="bg-card rounded-xl shadow-sm border border-border p-4 flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors"
          onClick={() => setIsColorModalOpen(true)}
        >
          <div className="flex items-center space-x-3">
            <Palette className="w-5 h-5 text-muted-foreground" />
            <span className="font-semibold text-sm">Color</span>
          </div>
          <div className="w-5 h-5 rounded-full" style={{ backgroundColor: color }} />
        </div>

        {/* Actions */}
        <div className="pt-4 space-y-3">
          <Button 
            variant="outline" 
            className="w-full h-12 rounded-xl text-primary border-transparent bg-card shadow-sm hover:bg-muted font-semibold text-sm"
            onClick={() => setIsRenameOpen(true)}
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Rename
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 rounded-xl text-destructive border-transparent bg-card shadow-sm hover:bg-muted font-semibold text-sm"
            onClick={() => setIsDeleteOpen(true)}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </main>

      <Dialog open={isColorModalOpen} onOpenChange={setIsColorModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Select Deck Color</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-5 gap-4 py-4">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => handleUpdateColor(c)}
                className={`w-12 h-12 rounded-full transition-all mx-auto ${
                  color === c ? "ring-2 ring-primary ring-offset-2 scale-110" : "hover:scale-110"
                }`}
                style={{ backgroundColor: c }}
                aria-label={`Select color ${c}`}
                type="button"
              />
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <RenameDeckModal 
        deckId={deck.id} 
        initialName={deck.name} 
        open={isRenameOpen} 
        onOpenChange={setIsRenameOpen} 
      />
      <DeleteDeckModal 
        deckId={deck.id} 
        deckName={deck.name} 
        open={isDeleteOpen} 
        onOpenChange={setIsDeleteOpen} 
      />
    </div>
  );
}
