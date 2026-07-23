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

  const { error } = await supabase.from("decks").insert({
    name,
    color,
    user_id: userData.user.id,
  });

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  return { success: true };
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
  revalidatePath(`/decks/${id}`);
  revalidatePath(`/decks/${id}/settings`);
  return { success: true };
}

export async function deleteDeck(id: string) {
  const supabase = await createClient();

  // Soft delete by setting deleted_at
  const { error } = await supabase
    .from("decks")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  return { success: true };
}
