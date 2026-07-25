import { Layers } from "lucide-react";
import { TopHeader } from "@/components/shared/top-header";
import { BottomNav } from "@/components/shared/bottom-nav";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";

async function ReportsContent() {
  await connection();
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    redirect("/login");
  }

  // Fetch all active cards
  const { data: cards } = await supabase
    .from("cards")
    .select("*")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null);

  // Fetch all active decks
  const { data: decks } = await supabase
    .from("decks")
    .select("*")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null);

  // Fetch user settings to get max box level
  const { data: settings } = await supabase
    .from("user_settings")
    .select("leitner_intervals")
    .eq("user_id", userData.user.id)
    .single();

  let maxBox = 7;
  if (settings?.leitner_intervals && Array.isArray(settings.leitner_intervals)) {
    maxBox = settings.leitner_intervals.length;
  }

  const activeCards = cards || [];
  const activeDecks = decks || [];

  // Calculate Total Studied (cards reviewed at least once)
  const totalStudied = activeCards.filter((c) => c.last_reviewed_at !== null).length;

  // Calculate Box Distribution
  // Create an array for all possible boxes from 1 to maxBox
  const boxDistribution = Array.from({ length: maxBox }, (_, i) => {
    const boxLevel = i + 1;
    const count = activeCards.filter((c) => c.box_level === boxLevel).length;
    const percent = activeCards.length > 0 ? Math.round((count / activeCards.length) * 100) : 0;
    return { box: boxLevel, count, percent };
  });

  // Calculate Deck Mastery
  const deckMastery = activeDecks.map((deck) => {
    const deckCards = activeCards.filter((c) => c.deck_id === deck.id);
    const totalDeckCards = deckCards.length;
    // Considered mastered if it's in the max box
    const masteredCards = deckCards.filter((c) => c.box_level >= maxBox).length;
    const percentage = totalDeckCards > 0 ? Math.round((masteredCards / totalDeckCards) * 100) : 0;

    return {
      id: deck.id,
      name: deck.name,
      progress: `${masteredCards}/${totalDeckCards}`,
      percentage,
    };
  });

  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <TopHeader title="Reports" backHref="/dashboard" />

      <main className="p-4 max-w-3xl mx-auto space-y-6">
        {/* Top Stats */}
        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Layers className="w-5 h-5" />
              <span className="font-semibold">Total Studied</span>
            </div>
            <div className="font-bold text-lg">
              {totalStudied} <span className="text-sm text-muted-foreground font-normal">cards</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div>
          <h2 className="text-sm font-semibold mb-3">Leitner Box Distribution</h2>
          <div className="bg-card rounded-2xl shadow-sm border border-border p-4 pt-6">
            {activeCards.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground py-4">No cards available.</p>
            ) : (
              <div className="space-y-3">
                {boxDistribution.map((level) => (
                  <div key={level.box} className="flex items-center text-xs font-medium">
                    <span className="w-12 text-muted-foreground font-semibold">Box {level.box}</span>
                    <div className="flex-1 ml-2 relative flex items-center">
                      <div 
                        className="h-6 bg-primary/70 rounded-md transition-all duration-500"
                        style={{ width: `${level.percent}%` }}
                      />
                      <span className="ml-2 text-xs font-bold text-foreground">{level.percent}% ({level.count})</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Deck Progress (Cards in Max Box) */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold mb-1">Deck Mastery (Box {maxBox})</h2>
          {activeDecks.length === 0 ? (
             <p className="text-center text-sm text-muted-foreground py-4 bg-card rounded-xl border border-border">No decks available.</p>
          ) : (
            deckMastery.map((deck) => (
              <div key={deck.id} className="bg-card rounded-xl shadow-sm border border-border p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-sm">{deck.name}</h3>
                    <p className="text-xs text-muted-foreground">Completed: {deck.progress}</p>
                  </div>
                  <div className="font-bold text-sm text-primary">
                    {deck.percentage}%
                  </div>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${deck.percentage}%` }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

export default function ReportsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary/30" />}>
      <ReportsContent />
    </Suspense>
  );
}
