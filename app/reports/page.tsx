import { Layers } from "lucide-react";
import { BottomNav } from "@/components/shared/bottom-nav";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { Card } from "@/components/ui/card";
import { TopHeader } from "@/components/shared/top-header";

async function ReportsContent() {
  await connection();
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    redirect("/auth/login");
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

  // Calculate Box Distribution (Keep exact graphic logic)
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
    <div className="min-h-screen bg-background px-4 py-6 pb-28 max-w-md mx-auto flex flex-col justify-between">
      <div>
        <TopHeader title="Reports" backHref="/dashboard" />

        <main className="space-y-4">
          {/* Streak Card */}
          {/* <Card className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Flame className="w-5 h-5 text-foreground" />
              <span className="font-semibold text-base text-foreground">Streak</span>
            </div>
            <div className="flex items-baseline">
              <span className="font-bold text-lg text-foreground">10</span>
              <span className="text-sm font-normal text-muted-foreground ml-1">days</span>
            </div>
          </Card> */}

          {/* Total Studied Card */}
          <Card className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-foreground" />
              <span className="font-semibold text-base text-foreground">
                Total Studied
              </span>
            </div>
            <div className="flex items-baseline">
              <span className="font-bold text-lg text-foreground">
                {totalStudied}
              </span>
              <span className="text-sm font-normal text-muted-foreground ml-1">
                cards
              </span>
            </div>
          </Card>

          {/* Accuracy Card
          <Card className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-foreground" />
              <span className="font-semibold text-base text-foreground">Accuracy</span>
            </div>
            <span className="font-bold text-lg text-foreground">50%</span>
          </Card> */}

          {/* Leitner Level Distribution Chart Card */}
          <Card className="p-4 space-y-4">
            <h2 className="text-lg font-bold text-foreground">
              Leitner Level Distribution
            </h2>
            {activeCards.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground py-4">
                No cards available.
              </p>
            ) : (
              <div className="space-y-4">
                {boxDistribution.map((level) => (
                  <div
                    key={level.box}
                    className="flex items-center text-xs font-medium"
                  >
                    <span className="text-muted-foreground text-end font-semibold">
                      Box {level.box}
                    </span>
                    <div className="flex-1 ml-2 relative flex items-center">
                      <div
                        className="h-6 bg-primary/70 rounded-md transition-all duration-500"
                        style={{ width: `${Math.max(level.percent, 4)}%` }}
                      />
                      <span className="ml-2 text-xs font-bold text-foreground">
                        {level.count} ({level.percent}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Deck Progress Cards */}
          <div className="space-y-4">
            {activeDecks.length === 0 ? (
              <Card className="text-center py-4">
                <p className="text-sm text-muted-foreground">
                  No decks available.
                </p>
              </Card>
            ) : (
              deckMastery.map((deck) => (
                <Card key={deck.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-base text-foreground">
                        {deck.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Completed: {deck.progress}
                      </p>
                    </div>
                    <div className="font-bold text-base text-foreground">
                      {deck.percentage}%
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-secondary/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-300"
                      style={{ width: `${deck.percentage}%` }}
                    />
                  </div>
                </Card>
              ))
            )}
          </div>
        </main>
      </div>

      <BottomNav />
    </div>
  );
}

export default function ReportsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ReportsContent />
    </Suspense>
  );
}
