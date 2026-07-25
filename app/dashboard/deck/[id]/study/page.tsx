import { getDueCards } from "@/app/actions/study";
import { StudyInteractive } from "@/components/study/study-interactive";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import { connection } from "next/server";

async function DeckStudyContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  
  // Fetch deck name
  const supabase = await createClient();
  const { data: deck } = await supabase.from("decks").select("name").eq("id", id).single();
  
  const { data: cards, error } = await getDueCards(id);
  
  if (error || !cards) {
    redirect("/dashboard");
  }

  return (
    <StudyInteractive 
      deckId={id} 
      deckName={deck?.name || "Study Deck"} 
      cards={cards} 
    />
  );
}

export default function DeckStudyPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <DeckStudyContent params={params} />
    </Suspense>
  );
}
