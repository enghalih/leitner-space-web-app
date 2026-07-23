"use client";

import { useState, useEffect } from "react";
import { ResponsiveModal } from "@/components/shared/responsive-modal";
import { RichTextEditor } from "@/components/shared/rich-text-editor";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface CardBottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialFront?: string;
  initialBack?: string;
  onSave: (front: string, back: string) => Promise<void>;
  mode: "create" | "edit";
}

export function CardBottomSheet({
  open,
  onOpenChange,
  initialFront = "",
  initialBack = "",
  onSave,
  mode,
}: CardBottomSheetProps) {
  const [front, setFront] = useState(initialFront);
  const [back, setBack] = useState(initialBack);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setFront(initialFront);
      setBack(initialBack);
    }
  }, [open, initialFront, initialBack]);

  const handleSave = async () => {
    if (!front || !back) {
      alert("Both front and back content are required");
      return;
    }
    
    setLoading(true);
    try {
      await onSave(front, back);
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      alert("Failed to save card");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title={mode === "create" ? "Create New Card" : "Edit Card"}
    >
      <div className="flex flex-col gap-4 mt-4">
        <div className="flex flex-col gap-2">
          <Label className="font-semibold text-base">Front Content</Label>
          <RichTextEditor 
            content={front} 
            onChange={setFront} 
            placeholder="Question, concept, or term..."
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="font-semibold text-base">Back Content</Label>
          <RichTextEditor 
            content={back} 
            onChange={setBack} 
            placeholder="Answer or explanation..."
          />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={loading || !front || !back}>
            {loading ? "Saving..." : "Save Card"}
          </Button>
        </div>
      </div>
    </ResponsiveModal>
  );
}
