import { Flame, Plus } from "lucide-react";
import { DeckCard } from "@/components/shared/deck-card";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { CreateDeckModal } from "@/components/decks/create-deck-modal";
import { Button } from "@/components/ui/button";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData?.user) {
    redirect("/auth/login");
  }

  const { data: decks } = await supabase
    .from("decks")
    .select("*")
    .eq("user_id", userData.user.id)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  return (
    <div className="relative min-h-screen bg-secondary/30 pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-background border-b border-border">
        <h1 className="text-xl font-bold flex items-center space-x-2">
          <span>Leitner Space</span>
        </h1>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 text-orange-500 bg-orange-500/10 px-2 py-1 rounded-full">
            <Flame className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold">5</span>
          </div>
          <CreateDeckModal>
            <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
              <Plus className="w-4 h-4" />
            </Button>
          </CreateDeckModal>
        </div>
      </header>

      {/* Main Content List */}
      <div className="p-4 space-y-4 max-w-3xl mx-auto">
        {!decks || decks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center border rounded-xl border-dashed bg-card mt-8">
            <h3 className="text-lg font-medium">No decks yet</h3>
            <p className="text-sm text-muted-foreground mt-2 mb-6">
              Create your first deck to start learning!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {decks.map((deck) => (
              <DeckCard
                key={deck.id}
                id={deck.id}
                name={deck.name}
                totalCards={0} // To be implemented with related table
                studyCount={0}
                color={deck.color || "#5570F1"}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Study All Button */}
      {decks && decks.length > 0 && (
        <div className="fixed bottom-20 left-0 w-full px-4 z-40 pointer-events-none">
          <div className="max-w-3xl mx-auto flex justify-center">
            <Button 
              className="w-full max-w-md rounded-full h-12 shadow-lg pointer-events-auto text-base font-semibold"
              size="lg"
            >
              Study All
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
