import { Suspense } from "react";
import { connection } from "next/server";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopHeader } from "@/components/shared/top-header";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

async function ResultContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ sessionId?: string }>;
}) {
  await connection();
  const { id } = await params;
  const { sessionId } = await searchParams;

  const supabase = await createClient();

  // Fetch Deck Details
  const { data: deck } = await supabase
    .from("decks")
    .select("name")
    .eq("id", id)
    .single();

  const deckName = deck?.name || "Flashcard";

  // Fetch Session Data
  let sessionData: any = null;

  if (sessionId) {
    const { data } = await supabase
      .from("study_sessions")
      .select("*")
      .eq("id", sessionId)
      .single();
    sessionData = data;
  }

  if (!sessionData) {
    const { data } = await supabase
      .from("study_sessions")
      .select("*")
      .eq("deck_id", id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    sessionData = data;
  }

  const correct = sessionData?.correct_count ?? 0;
  const wrong = sessionData?.wrong_count ?? 0;
  const duration = sessionData?.duration_seconds ?? 0;
  const total = correct + wrong;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  const avgSeconds = total > 0 ? Math.round(duration / total) : 0;
  const mm = String(Math.floor(avgSeconds / 60)).padStart(2, "0");
  const ss = String(avgSeconds % 60).padStart(2, "0");
  const formattedAvgTime = `${mm}:${ss}`;

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 max-w-md md:max-w-2xl lg:max-w-3xl md:ml-64 mx-auto">
      <TopHeader title={deckName} backHref="/dashboard" />

      <main className="flex-1 flex flex-col justify-center my-auto w-full max-w-lg mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground">
            You have finished <span className="text-primary">{deckName}</span> Deck!
          </h2>
        </div>

        <div className="bg-card text-card-foreground rounded-2xl border border-border/40 p-6 space-y-6">
          <div className="flex justify-between items-center font-bold">
            <span>Percentage</span>
            <span>{percentage}%</span>
          </div>

          <div className="flex justify-between items-center font-bold text-success">
            <span>Correct</span>
            <div className="flex items-center space-x-1">
              <Check className="w-5 h-5" />
              <span>{correct}</span>
            </div>
          </div>

          <div className="flex justify-between items-center font-bold text-destructive">
            <span>Wrong</span>
            <div className="flex items-center space-x-1">
              <X className="w-5 h-5" />
              <span>{wrong}</span>
            </div>
          </div>

          <div className="flex justify-between items-center font-bold text-muted-foreground">
            <span>Average Time per Card</span>
            <span>{formattedAvgTime}</span>
          </div>
        </div>

        <div>
          <Button asChild className="w-full h-14 rounded-full text-base font-bold" size="lg">
            <Link href="/dashboard">
              Back to Home
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

export default function ResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ sessionId?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ResultContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
