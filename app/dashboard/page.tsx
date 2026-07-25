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
    .select("deck_id, next_review_date, last_reviewed_at")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null);

  // Group cards by deck
  const deckStats: Record<string, { leftToday: number, totalToday: number }> = {};
  
  if (decks) {
    decks.forEach(d => {
      deckStats[d.id] = { leftToday: 0, totalToday: 0 };
    });
  }

  if (cards) {
    const now = new Date();
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    cards.forEach(card => {
      if (!deckStats[card.deck_id]) return;

      const reviewDate = new Date(card.next_review_date);
      const isDue = reviewDate <= now;
      
      const lastReviewedDate = card.last_reviewed_at ? new Date(card.last_reviewed_at) : null;
      const studiedToday = lastReviewedDate && lastReviewedDate >= startOfDay && reviewDate > now;

      if (isDue) {
        deckStats[card.deck_id].leftToday += 1;
        deckStats[card.deck_id].totalToday += 1;
      } else if (studiedToday) {
        deckStats[card.deck_id].totalToday += 1;
      }
    });
  }

  return (
    <div className="relative min-h-screen bg-secondary/30 pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-background border-b border-border">
        <h1 className="text-xl font-bold flex items-center space-x-2">
          <span>Leitner Space</span>
        </h1>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 text-orange-500 bg-orange-500/10 px-2 py-1 rounded-full">
            <Flame className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold">5</span>
          </div>
          <CreateDeckModal>
            <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
              <Plus className="w-4 h-4" />
            </Button>
          </CreateDeckModal>
        </div>
      </header>

      {/* Main Content List */}
      <div className="p-4 space-y-4 max-w-3xl mx-auto">
        {!decks || decks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl border-dashed bg-card mt-8">
            <h3 className="text-lg font-medium">No decks yet</h3>
            <p className="text-sm text-muted-foreground mt-2 mb-6">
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
                totalCards={deckStats[deck.id]?.totalToday || 0}
                studyCount={deckStats[deck.id]?.leftToday || 0}
                color={deck.color || "#5570F1"}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Study All Button */}
      {decks && decks.length > 0 && (
        <div className="fixed bottom-20 left-0 w-full px-4 z-40 pointer-events-none">
          <div className="max-w-3xl mx-auto flex justify-center">
            <Button 
              asChild
              className="w-full max-w-md rounded-full h-12 shadow-lg pointer-events-auto text-base font-semibold"
              size="lg"
            >
              <Link href="/dashboard/study">
                Study All
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary/30" />}>
      <DashboardContent />
    </Suspense>
  );
}
