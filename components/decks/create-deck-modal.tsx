"use client";

import { useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createDeck } from "@/app/actions/decks";
import { ResponsiveModal } from "@/components/shared/responsive-modal";

interface CreateDeckModalProps {
  children: ReactNode;
}

export function CreateDeckModal({ children }: CreateDeckModalProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const result = await createDeck(formData);

    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      setOpen(false);
      if (result.deckId) {
        router.push(`/dashboard/deck/${result.deckId}`);
      }
    }
  };

  return (
    <>
      <div onClick={() => setOpen(true)} className="inline-block cursor-pointer">
        {children}
      </div>

      <ResponsiveModal
        open={open}
        onOpenChange={setOpen}
        title="Create New Deck"
        description="Give your new deck a name to start adding flashcards."
      >
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="e.g. Spanish Vocabulary"
              required
              autoFocus
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </div>
        </form>
      </ResponsiveModal>
    </>
  );
}
