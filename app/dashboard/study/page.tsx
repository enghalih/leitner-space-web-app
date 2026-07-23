import { getDueCards } from "@/app/actions/study";
import { StudyInteractive } from "@/components/study/study-interactive";
import { redirect } from "next/navigation";

export default async function GlobalStudyPage() {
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
