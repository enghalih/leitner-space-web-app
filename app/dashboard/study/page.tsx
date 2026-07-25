import { getDueCards } from "@/app/actions/study";
import { StudyInteractive } from "@/components/study/study-interactive";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";

async function GlobalStudyContent() {
  await connection();
  const { data: cards, error } = await getDueCards();
  
  if (error || !cards) {
    redirect("/dashboard");
  }

  return (
    <StudyInteractive 
      deckName="Study All Decks" 
      cards={cards} 
    />
  );
}

export default function GlobalStudyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <GlobalStudyContent />
    </Suspense>
  );
}
