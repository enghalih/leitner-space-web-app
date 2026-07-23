"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createCard(deckId: string, frontContent: string, backContent: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("cards")
    .insert({
      deck_id: deckId,
      user_id: userData.user.id,
      front_content: frontContent,
      back_content: backContent,
      box_level: 1, // Default starting box
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath(`/dashboard/deck/${deckId}`);
  return { data };
}

export async function updateCard(cardId: string, deckId: string, frontContent: string, backContent: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("cards")
    .update({
      front_content: frontContent,
      back_content: backContent,
      updated_at: new Date().toISOString(),
    })
    .eq("id", cardId)
    .eq("user_id", userData.user.id)
    .select()
    .single();

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath(`/dashboard/deck/${deckId}`);
  return { data };
}

export async function deleteCards(cardIds: string[], deckId: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  const { error } = await supabase
    .from("cards")
    .delete()
    .in("id", cardIds)
    .eq("user_id", userData.user.id);

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath(`/dashboard/deck/${deckId}`);
  return { success: true };
}
