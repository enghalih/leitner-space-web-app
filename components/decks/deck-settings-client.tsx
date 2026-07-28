"use client";

import { useState } from "react";
import {
  ArrowLeftRight,
  Palette,
  Edit3,
  Trash2,
  Volume2,
  ChevronRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ResponsiveModal } from "@/components/shared/responsive-modal";
import { TopHeader } from "@/components/shared/top-header";
import { BottomNav } from "@/components/shared/bottom-nav";
import { updateDeck } from "@/app/actions/decks";
import { RenameDeckModal } from "./rename-deck-modal";
import { DeleteDeckModal } from "./delete-deck-modal";
import { Database } from "@/lib/database.types";

type Deck = Database["public"]["Tables"]["decks"]["Row"];

interface DeckSettingsClientProps {
  deck: Deck;
}

// const PRESET_COLORS = [
//   "#5570F1",
//   "#22C55E",
//   "#EF4444",
//   "#EAB308",
//   "#8B5CF6",
//   "#EC4899",
//   "#F97316",
//   "#14B8A6",
//   "#06B6D4",
//   "#64748B",
// ];

export function DeckSettingsClient({ deck }: DeckSettingsClientProps) {
  const [direction, setDirection] = useState(deck.cards_direction || "f2b");
  // const [color, setColor] = useState(deck.color || "#5570F1");

  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  // const [isColorModalOpen, setIsColorModalOpen] = useState(false);

  const handleUpdateDirection = async (newDir: "f2b" | "b2f" | "acak") => {
    setDirection(newDir);
    const formData = new FormData();
    formData.append("cards_direction", newDir);
    await updateDeck(deck.id, formData);
  };

  // const handleUpdateColor = async (newColor: string) => {
  //   setColor(newColor);
  //   setIsColorModalOpen(false);
  //   const formData = new FormData();
  //   formData.append("color", newColor);
  //   await updateDeck(deck.id, formData);
  // };

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-28 max-w-md md:max-w-3xl lg:max-w-5xl md:ml-64 mx-auto flex flex-col justify-between">
      <div>
        <TopHeader title="Box Settings" backHref="/dashboard" />

        <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Cards Direction */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="w-full md:col-span-2">
                <Card className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <ArrowLeftRight className="w-5 h-5 text-foreground" />
                    <span className="font-semibold text-base text-foreground">
                      Cards Direction
                    </span>
                  </div>
                  <div className="text-sm font-semibold flex items-center gap-1 text-foreground">
                    {direction === "f2b" && (
                      <>
                        <ArrowLeftRight className="w-4 h-4" /> F2B
                      </>
                    )}
                    {direction === "b2f" && (
                      <>
                        <ArrowLeftRight className="w-4 h-4" /> B2F
                      </>
                    )}
                    {direction === "acak" && <span>Random</span>}
                  </div>
                </Card>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-lg">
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

          {/* Reminder
          <Card className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-foreground" />
              <span className="font-semibold text-base text-foreground">Reminder</span>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground" />
          </Card> */}

          {/* Color */}
          {/* <Card
            className="flex items-center justify-between cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => setIsColorModalOpen(true)}
          >
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 text-foreground" />
              <span className="font-semibold text-base text-foreground">Color</span>
            </div>
            <div
              className="w-5 h-5 rounded-full"
              style={{ backgroundColor: color }}
            />
          </Card> */}

          {/* Action Cards */}
          <Card
            className="flex items-center justify-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors text-primary"
            onClick={() => setIsRenameOpen(true)}
          >
            <Edit3 className="w-5 h-5" />
            <span className="font-bold text-base">Rename</span>
          </Card>

          <Card
            className="flex items-center justify-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors text-destructive"
            onClick={() => setIsDeleteOpen(true)}
          >
            <Trash2 className="w-5 h-5" />
            <span className="font-bold text-base">Delete</span>
          </Card>
        </main>
      </div>

      {/* Select Deck Color Modal */}
      {/* <ResponsiveModal
        open={isColorModalOpen}
        onOpenChange={setIsColorModalOpen}
        title="Select Deck Color"
      >
        <div className="grid grid-cols-5 gap-4 py-4">
          {PRESET_COLORS.map((c) => (
            <button
              key={c}
              onClick={() => handleUpdateColor(c)}
              className={`w-10 h-10 rounded-full transition-all mx-auto ${
                color === c
                  ? "ring-2 ring-primary ring-offset-2 scale-110"
                  : "hover:scale-110"
              }`}
              style={{ backgroundColor: c }}
              aria-label={`Select color ${c}`}
              type="button"
            />
          ))}
        </div>
      </ResponsiveModal> */}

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

      <BottomNav />
    </div>
  );
}
