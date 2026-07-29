"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const DEFAULT_INTERVALS = [1, 2, 4, 8, 16, 32, 64];

export async function getDueCards(deckId?: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  // Grace window: include cards due up to 1 minute from now to prevent race condition on create
  const graceDate = new Date(Date.now() + 60 * 1000).toISOString();

  let query = supabase
    .from("cards")
    .select("*, decks(name, cards_direction)")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null)
    .lte("next_review_date", graceDate)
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

  // Calculate review date starting from today's midnight (00:00:00)
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let newBoxLevel = currentBoxLevel;
  let nextReviewDate = new Date(todayMidnight);

  if (isCorrect) {
    // Increment box, max out at intervals length
    newBoxLevel = Math.min(currentBoxLevel + 1, intervals.length);
    const daysToAdd = intervals[newBoxLevel - 1] || 1;
    nextReviewDate.setDate(todayMidnight.getDate() + daysToAdd);
  } else {
    // Reset to box 1, review tomorrow at 00:00:00
    newBoxLevel = 1;
    nextReviewDate.setDate(todayMidnight.getDate() + 1);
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

export async function createStudySession(
  deckId: string,
  correctCount: number,
  wrongCount: number,
  durationSeconds: number
) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("study_sessions")
    .insert({
      user_id: userData.user.id,
      deck_id: deckId,
      correct_count: correctCount,
      wrong_count: wrongCount,
      duration_seconds: durationSeconds,
    })
    .select()
    .single();

  if (error) {
    console.error("Failed to insert study_session:", error);
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/reports");
  revalidatePath(`/dashboard/deck/${deckId}/result`);
  return { success: true, sessionId: data.id };
}
