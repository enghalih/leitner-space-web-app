import { getTrashData } from "@/app/actions/trash";
import TrashClient from "./trash-client";
import { TopHeader } from "@/components/shared/top-header";
import { Suspense } from "react";
import { connection } from "next/server";

async function TrashContent() {
  await connection();
  const { decks, cards, error } = await getTrashData();

  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <TopHeader title="Trash" backHref="/settings" />

      <main className="p-4 max-w-3xl mx-auto space-y-6">
        {error ? (
          <div className="text-center text-red-500 font-semibold p-4">
            Failed to load trash data: {error}
          </div>
        ) : (
          <TrashClient initialDecks={decks || []} initialCards={cards || []} />
        )}
      </main>
    </div>
  );
}

export default function TrashPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary/30" />}>
      <TrashContent />
    </Suspense>
  );
}
