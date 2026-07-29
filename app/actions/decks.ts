"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createDeck(formData: FormData) {
  const supabase = await createClient();
  const name = formData.get("name") as string;
  const color = (formData.get("color") as string) || "#5570F1";

  if (!name) return { error: "Name is required" };

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return { error: "Not authenticated" };

  const { data, error } = await supabase
    .from("decks")
    .insert({
      name,
      color,
      user_id: userData.user.id,
    })
    .select()
    .single();

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/study");
  return { success: true, deckId: data.id };
}

export async function updateDeck(id: string, formData: FormData) {
  const supabase = await createClient();
  const name = formData.get("name") as string | null;
  const color = formData.get("color") as string | null;
  const cards_direction = formData.get("cards_direction") as "f2b" | "b2f" | "acak" | null;

  const updates: any = {};
  if (name) updates.name = name;
  if (color) updates.color = color;
  if (cards_direction) updates.cards_direction = cards_direction;

  const { error } = await supabase
    .from("decks")
    .update(updates)
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/study");
  revalidatePath(`/dashboard/deck/${id}`);
  revalidatePath(`/dashboard/deck/${id}/settings`);
  revalidatePath(`/dashboard/deck/${id}/study`);
  return { success: true };
}

export async function deleteDeck(id: string) {
  const supabase = await createClient();

  const now = new Date().toISOString();

  // Soft delete by setting deleted_at for the deck
  const { error: deckError } = await supabase
    .from("decks")
    .update({ deleted_at: now })
    .eq("id", id);

  if (deckError) return { error: deckError.message };

  // Soft delete all child cards as well
  const { error: cardsError } = await supabase
    .from("cards")
    .update({ deleted_at: now })
    .eq("deck_id", id)
    // only update those that aren't already deleted to avoid overwriting their deleted_at date
    .is("deleted_at", null);

  if (cardsError) {
    console.error("Failed to delete child cards:", cardsError);
    // Continuing because the deck was successfully deleted
  }

  revalidatePath("/dashboard");
  return { success: true };
}
