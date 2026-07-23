"use client";

import { useState, useEffect } from "react";
import { X, Check, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { recordAnswer } from "@/app/actions/study";

interface StudyInteractiveProps {
  deckId?: string;
  deckName?: string;
  cards: any[]; // We can use the Database Row type if we want, using any for brevity
}

export function StudyInteractive({ deckId, deckName = "Global Study", cards: initialCards }: StudyInteractiveProps) {
  const router = useRouter();
  const [queue, setQueue] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasRevealedAnswer, setHasRevealedAnswer] = useState(false);
  const [recording, setRecording] = useState(false);

  const totalCards = initialCards.length;
  const currentCard = queue[currentIndex];
  const progress = totalCards === 0 ? 100 : Math.round((currentIndex / totalCards) * 100);
  
  useEffect(() => {
    if (queue.length > 0 && currentIndex >= queue.length) {
      if (deckId) {
        router.replace(`/dashboard/deck/${deckId}/result`);
      } else {
        router.replace(`/dashboard`);
      }
    }
  }, [currentIndex, queue.length, deckId, router]);

  if (queue.length === 0) {
    return (
      <div className="flex flex-col h-screen bg-secondary/30 items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">No cards due!</h2>
        <p className="text-muted-foreground mb-8 text-center">You have no cards to review right now.</p>
        <Button size="lg" onClick={() => router.back()}>
          Return to Dashboard
        </Button>
      </div>
    );
  }

  if (currentIndex >= queue.length) {
    return (
      <div className="flex flex-col h-screen bg-secondary/30 items-center justify-center p-4">
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    );
  }

  const handleCardClick = () => {
    if (!isFlipped && !hasRevealedAnswer) {
      setIsFlipped(true);
      setHasRevealedAnswer(true);
    }
  };

  const handleAnswerClick = () => {
    setIsFlipped(true);
    setHasRevealedAnswer(true);
  };

  const submitAnswer = async (isCorrect: boolean) => {
    if (recording) return;
    setRecording(true);
    
    // Save to DB
    await recordAnswer(currentCard.id, isCorrect, currentCard.box_level);
    
    // Move to next card
    setIsFlipped(false);
    setHasRevealedAnswer(false);
    setCurrentIndex(prev => prev + 1);
    setRecording(false);
  };

  // Strip HTML for basic text preview (or we can render Rich Text directly via dangerouslySetInnerHTML)
  const renderContent = (html: string) => {
    return <div dangerouslySetInnerHTML={{ __html: html }} className="prose prose-sm dark:prose-invert max-w-none text-center" />;
  };

  const isRandomDir = currentCard.decks?.cards_direction === 'acak';
  const isBackToFront = currentCard.decks?.cards_direction === 'b2f' || (isRandomDir && Math.random() > 0.5);
  
  const frontContent = isBackToFront ? currentCard.back_content : currentCard.front_content;
  const backContent = isBackToFront ? currentCard.front_content : currentCard.back_content;

  return (
    <div className="flex flex-col h-screen bg-secondary/30">
      <header className="flex-none pt-2 px-4 bg-background">
        <div className="flex items-center h-14">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="-ml-2 mr-2 rounded-full">
            <X className="w-6 h-6" />
            <span className="sr-only">Close study</span>
          </Button>
          <h1 className="text-lg font-semibold flex-1 truncate">{currentCard.decks?.name || deckName}</h1>
          <span className="text-sm font-medium text-muted-foreground">{currentIndex + 1}/{totalCards}</span>
        </div>
      </header>

      <div className="flex-none px-4 pb-4 bg-background border-b border-border">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-semibold">{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-in-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>

      <main className="flex-1 p-4 flex flex-col max-w-2xl mx-auto w-full">
        {/* CSS 3D Card Animation */}
        <div 
          onClick={handleCardClick}
          className="flex-1 cursor-pointer select-none relative mb-4"
          style={{ perspective: "1000px" }}
        >
          <div 
            className="w-full h-full duration-500 transition-transform relative"
            style={{ 
              transformStyle: "preserve-3d", 
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" 
            }}
          >
            {/* Front Face */}
            <div 
              className="absolute inset-0 bg-card rounded-2xl shadow-sm border border-border p-6 flex flex-col justify-between"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="flex-1 flex items-center justify-center overflow-auto">
                {renderContent(frontContent)}
              </div>
              <div className="flex justify-between items-end mt-4">
                <div />
                <div className="text-xs font-bold text-muted-foreground">
                  Box {currentCard.box_level}
                </div>
              </div>
            </div>

            {/* Back Face */}
            <div 
              className="absolute inset-0 bg-card rounded-2xl shadow-sm border border-border p-6 flex flex-col justify-between"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <div className="flex-1 flex items-center justify-center overflow-auto">
                {renderContent(backContent)}
              </div>
              <div className="flex justify-between items-end mt-4">
                <div className="flex items-center text-muted-foreground text-xs font-semibold">
                  <Timer className="w-4 h-4 mr-1" />
                  <span>Answered</span>
                </div>
                <div className="text-xs font-bold text-muted-foreground">
                  Box {currentCard.box_level}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-none pb-4">
          {!hasRevealedAnswer ? (
            <Button 
              className="w-full h-14 rounded-xl text-base font-bold shadow-md" 
              onClick={handleAnswerClick}
            >
              Answer
            </Button>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="destructive" 
                className="h-14 rounded-xl text-base font-bold shadow-md bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                onClick={() => submitAnswer(false)}
                disabled={recording}
              >
                <X className="w-5 h-5 mr-2" />
                Wrong
              </Button>
              <Button 
                className="h-14 rounded-xl text-base font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-md"
                onClick={() => submitAnswer(true)}
                disabled={recording}
              >
                <Check className="w-5 h-5 mr-2" />
                Correct
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
