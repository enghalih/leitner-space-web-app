"use client";

import { use, useState } from "react";
import { X, Check, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasRevealedAnswer, setHasRevealedAnswer] = useState(false);
  const [progress] = useState(50); // 50%
  const [currentIndex] = useState(150);
  const [totalCards] = useState(300);
  const boxLevel = 3;

  const handleCardClick = () => {
    const nextFlippedState = !isFlipped;
    setIsFlipped(nextFlippedState);
    if (!hasRevealedAnswer && nextFlippedState) {
      setHasRevealedAnswer(true);
    }
  };

  const handleAnswerClick = () => {
    setIsFlipped(true);
    setHasRevealedAnswer(true);
  };

  const handleCorrect = () => {
    router.push(`/dashboard/deck/${resolvedParams.id}/result`);
  };

  const handleWrong = () => {
    setIsFlipped(false);
  };

  return (
    <div className="flex flex-col h-screen bg-secondary/30">
      {/* Custom Header with Progress Text */}
      <header className="flex-none pt-2 px-4 bg-background">
        <div className="flex items-center h-14">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="-ml-2 mr-2 rounded-full">
            <X className="w-6 h-6" />
            <span className="sr-only">Close study</span>
          </Button>
          <h1 className="text-lg font-semibold flex-1 truncate">English Vocabulary</h1>
          <span className="text-sm font-medium text-muted-foreground">{currentIndex}/{totalCards}</span>
        </div>
      </header>

      {/* Progress Bar Container */}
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

      {/* Main Card Area with 3D Flip */}
      <main className="flex-1 p-4 flex flex-col max-w-2xl mx-auto w-full">
        <div 
          onClick={handleCardClick}
          className="flex-1 cursor-pointer select-none perspective-1000 relative mb-4"
        >
          <div 
            className={`w-full h-full duration-500 transition-all rounded-2xl shadow-sm border border-border bg-card p-6 flex flex-col justify-between ${
              isFlipped ? "rotate-y-180" : ""
            }`}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front Side Content */}
            {!isFlipped && (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-2xl text-center font-bold text-foreground">
                  Good
                </p>
              </div>
            )}

            {/* Back Side Content */}
            {isFlipped && (
              <div className="flex-1 flex items-center justify-center [transform:rotateY(180deg)]">
                <p className="text-xl text-center leading-relaxed font-semibold text-foreground">
                  (Answer / Explanation would go here)
                </p>
              </div>
            )}
            
            {/* Card Footer Info */}
            <div className={`flex justify-between items-end mt-4 ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
              <div className="flex items-center text-muted-foreground text-xs font-semibold">
                {hasRevealedAnswer && (
                  <>
                    <Timer className="w-4 h-4 mr-1" />
                    <span>00:10</span>
                  </>
                )}
              </div>
              <div className="text-xs font-bold text-muted-foreground">
                Box {boxLevel}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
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
                onClick={handleWrong}
              >
                <X className="w-5 h-5 mr-2" />
                Wrong
              </Button>
              <Button 
                className="h-14 rounded-xl text-base font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-md"
                onClick={handleCorrect}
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
