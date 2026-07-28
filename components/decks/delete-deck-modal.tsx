"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { deleteDeck } from "@/app/actions/decks";
import { useRouter } from "next/navigation";
import { ResponsiveModal } from "@/components/shared/responsive-modal";

interface DeleteDeckModalProps {
  deckId: string;
  deckName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteDeckModal({
  deckId,
  deckName,
  open,
  onOpenChange,
}: DeleteDeckModalProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);
    const result = await deleteDeck(deckId);
    setLoading(false);

    if (!result.error) {
      onOpenChange(false);
      router.push("/dashboard");
    }
  };

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title="Are you absolutely sure?"
      description={`This will remove the deck "${deckName}" from your active list. You can restore it later from your settings before 30 days.`}
    >
      <div className="flex gap-2 pt-4">
        <Button
          variant="outline"
          onClick={() => onOpenChange(false)}
          disabled={loading}
          className="w-full text-base h-11"
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          onClick={handleDelete}
          disabled={loading}
          className="w-full text-base h-11"
        >
          {loading ? "Deleting..." : "Delete Deck"}
        </Button>
      </div>
    </ResponsiveModal>
  );
}
