"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { deleteDeck } from "@/app/actions/decks";
import { useRouter } from "next/navigation";

interface DeleteDeckModalProps {
  deckId: string;
  deckName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteDeckModal({ deckId, deckName, open, onOpenChange }: DeleteDeckModalProps) {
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
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[400px]">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl">Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription className="text-base mt-2">
            This will remove the deck "{deckName}" from your active list. You can restore it later from your settings. Deck ini akan <strong>dihapus permanen dalam 30 hari</strong> secara otomatis.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col sm:flex-col gap-2 sm:space-x-0 mt-4">
          <Button variant="destructive" onClick={handleDelete} disabled={loading} className="w-full text-base h-11">
            {loading ? "Deleting..." : "Delete Deck"}
          </Button>
          <AlertDialogCancel disabled={loading} className="w-full m-0 text-base h-11 border-border">
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
