"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function generateMockCards(deckId: string) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData?.user) {
    return { error: "Not authenticated" };
  }

  const mockCards = Array.from({ length: 20 }).map((_, i) => ({
    deck_id: deckId,
    user_id: userData.user.id,
    front_content: `<p>Mock Card <strong>Front</strong> ${i + 1}</p>`,
    back_content: `<p>Mock Card <em>Back</em> ${i + 1} with explanation.</p>`,
    box_level: 1,
    next_review_date: new Date().toISOString(),
  }));

  const { error } = await supabase.from("cards").insert(mockCards);

  if (error) {
    console.error(error);
    return { error: error.message };
  }

  revalidatePath(`/dashboard/deck/${deckId}`);
  return { success: true, count: 20 };
}
