import { Flame, Plus } from "lucide-react";
import { DeckCard } from "@/components/shared/deck-card";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { CreateDeckModal } from "@/components/decks/create-deck-modal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";

async function DashboardContent() {
  await connection();
  const supabase = await createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData?.user) {
    redirect("/auth/login");
  }

  // Fetch Decks
  const { data: decks } = await supabase
    .from("decks")
    .select("*")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  // Fetch Cards to calculate stats
  const { data: cards } = await supabase
    .from("cards")
    .select("deck_id, next_review_date")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null);

  // Group cards due today by deck
  const deckStats: Record<string, { dueToday: number }> = {};
  let totalDueAllDecks = 0;

  if (decks) {
    decks.forEach((d) => {
      deckStats[d.id] = { dueToday: 0 };
    });
  }

  if (cards) {
    const now = new Date();

    cards.forEach((card) => {
      if (!deckStats[card.deck_id]) return;

      const reviewDate = new Date(card.next_review_date);
      const isDue = reviewDate <= now;

      if (isDue) {
        deckStats[card.deck_id].dueToday += 1;
        totalDueAllDecks += 1;
      }
    });
  }

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-32 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto flex flex-col justify-between">
      <div>
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-foreground">
            <span className="md:hidden">Leitner Space</span>
            <span className="hidden md:inline">Decks</span>
          </h1>
          <div className="flex items-center gap-4">
            {/* <div className="flex items-center gap-1 font-bold text-orange-500">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
              <span>5</span>
            </div> */}
            <CreateDeckModal>
              <button
                type="button"
                className="w-10 h-10 rounded-full bg-card border border-border/40 flex items-center justify-center text-foreground hover:bg-card/80 transition-colors"
                aria-label="Create Deck"
              >
                <Plus className="w-5 h-5" />
              </button>
            </CreateDeckModal>
          </div>
        </header>

        {/* Deck List */}
        {!decks || decks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center rounded-lg border border-dashed border-border bg-card mt-4">
            <h3 className="text-base font-medium text-foreground">
              No decks yet
            </h3>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              Create your first deck to start learning!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {decks.map((deck) => (
              <DeckCard
                key={deck.id}
                id={deck.id}
                name={deck.name}
                studyCount={deckStats[deck.id]?.dueToday || 0}
              />
            ))}
          </div>
        )}
      </div>

      {/* Sticky Bottom Study All Button */}
      {decks && decks.length > 0 && (
        <div className="fixed bottom-20 md:bottom-8 left-0 right-0 md:left-64 px-4 z-30 pointer-events-none">
          <div className="max-w-sm mx-auto pointer-events-auto">
            <Button asChild variant={"default"} size={"lg"} className="w-full">
              <Link href="/dashboard/study">
                Study All ({totalDueAllDecks})
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

import DashboardLoading from "./loading";

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent />
    </Suspense>
  );
}
