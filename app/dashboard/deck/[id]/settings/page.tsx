import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { DeckSettingsClient } from "@/components/decks/deck-settings-client";
import { connection } from "next/server";

export default async function BoxSettingsPage({ params }: { params: Promise<{ id: string }> }) {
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
