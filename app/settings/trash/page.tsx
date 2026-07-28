import { getTrashData } from "@/app/actions/trash";
import TrashClient from "./trash-client";
import { TopHeader } from "@/components/shared/top-header";
import { BottomNav } from "@/components/shared/bottom-nav";
import { Suspense } from "react";
import { connection } from "next/server";

async function TrashContent() {
  await connection();
  const { decks, cards, error } = await getTrashData();

  return (
    <div className="min-h-screen pb-20 px-4 py-6 max-w-md md:max-w-4xl lg:max-w-5xl md:ml-64 mx-auto">
      <TopHeader title="Trash" backHref="/settings" />

      <main className="space-y-6">
        {error ? (
          <div className="text-center text-destructive font-semibold p-4">
            Failed to load trash data: {error}
          </div>
        ) : (
          <TrashClient initialDecks={decks || []} initialCards={cards || []} />
        )}
      </main>
    </div>
  );
}

import TrashLoading from "./loading";

export default function TrashPage() {
  return (
    <Suspense fallback={<TrashLoading />}>
      <TrashContent />
    </Suspense>
  );
}
