"use server";

import { createClient } from "@/lib/supabase/server";

const DEFAULT_INTERVALS = [1, 2, 4, 8, 16, 32, 64];

export async function getDueCards(deckId?: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  let query = supabase
    .from("cards")
    .select("*, decks(name, cards_direction)")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null)
    .lte("next_review_date", new Date().toISOString())
    .order("next_review_date", { ascending: true })
    .limit(100);

  if (deckId) {
    query = query.eq("deck_id", deckId);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  return { data };
}

export async function recordAnswer(cardId: string, isCorrect: boolean, currentBoxLevel: number) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  // Get user settings for intervals
  const { data: settings } = await supabase
    .from("user_settings")
    .select("leitner_intervals")
    .eq("user_id", userData.user.id)
    .single();

  // Handle potential null or invalid settings gracefully
  let intervals = DEFAULT_INTERVALS;
  if (settings?.leitner_intervals && Array.isArray(settings.leitner_intervals)) {
    intervals = settings.leitner_intervals as number[];
  }

  let newBoxLevel = currentBoxLevel;
  let nextReviewDate = new Date();

  if (isCorrect) {
    // Increment box, max out at intervals length
    newBoxLevel = Math.min(currentBoxLevel + 1, intervals.length);
    const daysToAdd = intervals[newBoxLevel - 1];
    nextReviewDate.setDate(nextReviewDate.getDate() + daysToAdd);
  } else {
    // Reset to box 1, due immediately
    newBoxLevel = 1;
  }

  const { data, error } = await supabase
    .from("cards")
    .update({
      box_level: newBoxLevel,
      next_review_date: nextReviewDate.toISOString(),
      last_reviewed_at: new Date().toISOString(),
    })
    .eq("id", cardId)
    .eq("user_id", userData.user.id)
    .select()
    .single();

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  return { data };
}
