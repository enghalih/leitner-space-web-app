import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { DeckPageInteractive } from "@/components/cards/deck-page-interactive";
import { Suspense } from "react";
import { connection } from "next/server";

async function DeckContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  
  const supabase = await createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData?.user) {
    redirect("/auth/login");
  }

  // Fetch Deck
  const { data: deck, error: deckError } = await supabase
    .from("decks")
    .select("*")
    .eq("id", id)
    .single();

  if (deckError || !deck || deck.user_id !== userData.user.id || deck.deleted_at !== null) {
    notFound();
  }

  // Fetch Cards for the Deck
  const { data: cards, error: cardsError } = await supabase
    .from("cards")
    .select("*")
    .eq("deck_id", deck.id)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (cardsError) {
    console.error(cardsError);
  }

  return <DeckPageInteractive deck={deck} initialCards={cards || []} />;
}

export default function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <DeckContent params={params} />
    </Suspense>
  );
}
