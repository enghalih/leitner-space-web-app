import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { DeckSettingsClient } from "@/components/decks/deck-settings-client";
import { Suspense } from "react";
import { connection } from "next/server";

async function BoxSettingsContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  
  const supabase = await createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    redirect("/auth/login");
  }

  const { data: deck, error } = await supabase
    .from("decks")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !deck || deck.user_id !== userData.user.id || deck.deleted_at !== null) {
    notFound();
  }

  return <DeckSettingsClient deck={deck} />;
}

export default function BoxSettingsPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <BoxSettingsContent params={params} />
    </Suspense>
  );
}
