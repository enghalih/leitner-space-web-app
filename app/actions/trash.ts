"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

/**
 * Perform auto-cleanup for items deleted more than 30 days ago.
 */
async function autoCleanup(supabase: any, userId: string) {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const cutoffDate = thirtyDaysAgo.toISOString();

  // Permanently delete cards older than 30 days
  await supabase
    .from("cards")
    .delete()
    .eq("user_id", userId)
    .not("deleted_at", "is", null)
    .lt("deleted_at", cutoffDate);

  // Permanently delete decks older than 30 days
  await supabase
    .from("decks")
    .delete()
    .eq("user_id", userId)
    .not("deleted_at", "is", null)
    .lt("deleted_at", cutoffDate);
}

export async function getTrashData() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  // Run auto cleanup before fetching
  await autoCleanup(supabase, userData.user.id);

  // Fetch deleted decks
  const { data: decks, error: decksError } = await supabase
    .from("decks")
    .select("*")
    .eq("user_id", userData.user.id)
    .not("deleted_at", "is", null);

  if (decksError) return { error: decksError.message };

  // Fetch deleted cards (whether their deck is deleted or not)
  const { data: cards, error: cardsError } = await supabase
    .from("cards")
    .select("*, decks(name)")
    .eq("user_id", userData.user.id)
    .not("deleted_at", "is", null);

  if (cardsError) return { error: cardsError.message };

  return { decks, cards };
}

export async function restoreItems(deckIds: string[], cardIds: string[]) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) return { error: "Not authenticated" };

  if (deckIds.length > 0) {
    // Restore decks
    await supabase
      .from("decks")
      .update({ deleted_at: null })
      .in("id", deckIds)
      .eq("user_id", userData.user.id);

    // Also restore their child cards
    await supabase
      .from("cards")
      .update({ deleted_at: null })
      .in("deck_id", deckIds)
      .eq("user_id", userData.user.id);
  }

  if (cardIds.length > 0) {
    // Restore individual cards
    await supabase
      .from("cards")
      .update({ deleted_at: null })
      .in("id", cardIds)
      .eq("user_id", userData.user.id);
  }

  revalidatePath("/dashboard");
  revalidatePath("/settings/trash");
  return { success: true };
}

export async function permanentlyDeleteItems(deckIds: string[], cardIds: string[]) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) return { error: "Not authenticated" };

  // Note: if deleting a deck cascades to its cards in Supabase, we don't strictly need to delete the child cards manually.
  // But to be safe and explicit, we'll delete the cards first.

  if (deckIds.length > 0) {
    // Delete child cards of the selected decks
    await supabase
      .from("cards")
      .delete()
      .in("deck_id", deckIds)
      .eq("user_id", userData.user.id);

    // Delete decks
    await supabase
      .from("decks")
      .delete()
      .in("id", deckIds)
      .eq("user_id", userData.user.id);
  }

  if (cardIds.length > 0) {
    // Delete individual cards
    await supabase
      .from("cards")
      .delete()
      .in("id", cardIds)
      .eq("user_id", userData.user.id);
  }

  revalidatePath("/dashboard");
  revalidatePath("/settings/trash");
  return { success: true };
}
