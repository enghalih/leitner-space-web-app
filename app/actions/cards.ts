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
      next_review_date: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/study");
  revalidatePath(`/dashboard/deck/${deckId}`);
  revalidatePath(`/dashboard/deck/${deckId}/study`);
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
    })
    .eq("id", cardId)
    .eq("user_id", userData.user.id)
    .select()
    .single();

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/study");
  revalidatePath(`/dashboard/deck/${deckId}`);
  revalidatePath(`/dashboard/deck/${deckId}/study`);
  return { data };
}

export async function deleteCards(cardIds: string[], deckId: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  // Soft delete cards
  const { error } = await supabase
    .from("cards")
    .update({
      deleted_at: new Date().toISOString(),
    })
    .in("id", cardIds)
    .eq("user_id", userData.user.id);

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/study");
  revalidatePath(`/dashboard/deck/${deckId}`);
  revalidatePath(`/dashboard/deck/${deckId}/study`);
  return { success: true };
}
