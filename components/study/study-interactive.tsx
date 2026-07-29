"use client";

import { useState, useEffect } from "react";
import { X, Check, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { recordAnswer } from "@/app/actions/study";
import { TopHeader } from "@/components/shared/top-header";
import { Card } from "@/components/ui/card";
import { BottomNav } from "@/components/shared/bottom-nav";

interface StudyInteractiveProps {
  deckId?: string;
  deckName?: string;
  cards: any[];
}

export function StudyInteractive({
  deckId,
  deckName = "Global Study",
  cards: initialCards,
}: StudyInteractiveProps) {
  const router = useRouter();
  const [queue, setQueue] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasRevealedAnswer, setHasRevealedAnswer] = useState(false);
  const [recording, setRecording] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);

  const totalCards = initialCards.length;
  const currentCard = queue[currentIndex];
  const progress =
    totalCards === 0 ? 100 : Math.round((currentIndex / totalCards) * 100);

  // Reset timer state when switching to a new card
  useEffect(() => {
    setTimerSeconds(0);
  }, [currentIndex]);

  // Timer ticks while card is NOT YET revealed (thinking phase)
  // Stops the moment the card is opened/revealed!
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (currentCard && !hasRevealedAnswer) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentIndex, hasRevealedAnswer, currentCard]);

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
      <div className="min-h-screen bg-background px-4 py-6 max-w-md md:max-w-xl md:ml-64 mx-auto flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-bold mb-2 text-foreground">
          No cards due!
        </h2>
        <p className="text-muted-foreground mb-6 text-sm">
          You have no cards to review right now.
        </p>
        <Button
          variant="default"
          size={"lg"}
          className="w-full"
          onClick={() => router.back()}
        >
          Return to Dashboard
        </Button>
      </div>
    );
  }

  if (currentIndex >= queue.length) {
    return (
      <div className="min-h-screen bg-background px-4 py-6 max-w-md md:max-w-xl md:ml-64 mx-auto flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Redirecting...</p>
      </div>
    );
  }

  const handleCardClick = () => {
    if (!hasRevealedAnswer) {
      setIsFlipped(true);
      setHasRevealedAnswer(true);
    } else {
      // Once revealed, flip back and forth freely without double counting
      setIsFlipped((prev) => !prev);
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
    setCurrentIndex((prev) => prev + 1);
    setRecording(false);
  };

  // Dynamic font size helper with base (16px / text-base) and maximum (text-3xl)
  const getDynamicFontSize = (text: string) => {
    const cleanLength = text.replace(/<[^>]+>/g, "").trim().length;
    if (cleanLength <= 25) {
      return "text-3xl font-bold";
    } else if (cleanLength <= 60) {
      return "text-2xl font-bold";
    } else if (cleanLength <= 120) {
      return "text-xl font-semibold";
    } else if (cleanLength <= 200) {
      return "text-lg font-semibold";
    } else {
      return "text-base font-medium";
    }
  };

  const renderContent = (html: string) => {
    const fontSizeClass = getDynamicFontSize(html);
    return (
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        className={`prose prose-sm dark:prose-invert max-w-none text-center text-foreground ${fontSizeClass}`}
      />
    );
  };

  const isRandomDir = currentCard.decks?.cards_direction === "acak";
  const isBackToFront =
    currentCard.decks?.cards_direction === "b2f" ||
    (isRandomDir && Math.random() > 0.5);

  const frontContent = isBackToFront
    ? currentCard.back_content
    : currentCard.front_content;
  const backContent = isBackToFront
    ? currentCard.front_content
    : currentCard.back_content;

  // Format MM.SS (e.g., 60 seconds -> 01.00)
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const mm = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const ss = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${mm}.${ss}`;
  };

  const formattedTime = formatTime(timerSeconds);

  return (
    <div className="min-h-screen bg-background px-4 py-6 max-w-md md:max-w-4xl lg:max-w-6xl md:ml-64 mx-auto flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <TopHeader
          title={currentCard.decks?.name || deckName}
          backHref="/dashboard"
        />

        {/* --- MOBILE LAYOUT (< md) --- */}
        <div className="block md:hidden">
          {/* Progress Bar & Ratio Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm font-bold text-foreground mb-1">
              <span>{progress}%</span>
              <span>
                {currentIndex}/{totalCards}
              </span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden border border-border/40">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* 3D Flashcard Container */}
          <div
            onClick={handleCardClick}
            className="cursor-pointer select-none relative mb-4"
            style={{ perspective: "1000px" }}
          >
            <div
              className="w-full h-[380px] duration-500 transition-transform relative"
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front Face */}
              <Card
                className="absolute inset-0 p-8 flex flex-col items-center justify-center rounded-2xl border border-border/40 bg-card"
                style={{ backfaceVisibility: "hidden" }}
              >
                {renderContent(frontContent)}
              </Card>

              {/* Back Face */}
              <Card
                className="absolute inset-0 p-8 flex flex-col items-center justify-center rounded-2xl border border-border/40 bg-card"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                {renderContent(backContent)}
              </Card>
            </div>
          </div>

          {/* Box & Timer Footer Info Row */}
          <div className="flex items-center justify-between text-sm font-semibold text-foreground mb-6 px-1">
            {hasRevealedAnswer ? (
              <div className="flex items-center gap-1">
                <Timer className="w-4 h-4 text-foreground" />
                <span>{formattedTime}</span>
              </div>
            ) : (
              <div />
            )}
            <span>Box {currentCard.box_level}</span>
          </div>

          {/* Mobile Action Buttons */}
          <div className="pb-4">
            {!hasRevealedAnswer ? (
              <Button
                variant="default"
                size={"lg"}
                className="w-full h-12 rounded-full text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleAnswerClick}
              >
                Answer
              </Button>
            ) : (
              <div className="flex items-center gap-4">
                <Button
                  variant="destructive"
                  className="flex-1 h-12 rounded-full text-base font-bold flex items-center justify-center gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => submitAnswer(false)}
                  disabled={recording}
                  size={"lg"}
                >
                  <X className="w-5 h-5" />
                  <span>Wrong</span>
                </Button>
                <Button
                  variant="default"
                  className="flex-1 h-12 rounded-full text-base font-bold flex items-center justify-center gap-2 bg-success text-success-foreground hover:bg-success/90"
                  onClick={() => submitAnswer(true)}
                  disabled={recording}
                  size={"lg"}
                >
                  <Check className="w-5 h-5" />
                  <span>Correct</span>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* --- DESKTOP 2-COLUMN LAYOUT (>= md) --- */}
        <div className="hidden md:grid grid-cols-5 gap-8 items-start mb-6">
          {/* Column 1 (Left / Wider): Large 3D Flashcard */}
          <div
            onClick={handleCardClick}
            className="col-span-3 cursor-pointer select-none relative"
            style={{ perspective: "1000px" }}
          >
            <div
              className="w-full h-[460px] duration-500 transition-transform relative"
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front Face */}
              <Card
                className="absolute inset-0 p-8 flex flex-col items-center justify-center rounded-2xl border border-border/40 bg-card"
                style={{ backfaceVisibility: "hidden" }}
              >
                {renderContent(frontContent)}
              </Card>

              {/* Back Face */}
              <Card
                className="absolute inset-0 p-8 flex flex-col items-center justify-center rounded-2xl border border-border/40 bg-card"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                {renderContent(backContent)}
              </Card>
            </div>
          </div>

          {/* Column 2 (Right): Study Control Panel */}
          <Card className="col-span-2 p-6 space-y-6 border border-border/40 bg-card rounded-2xl">
            <div>
              <h3 className="text-base font-bold text-foreground mb-4">
                Study Progress
              </h3>

              {/* Progress & Ratio */}
              <div className="flex items-center justify-between text-sm font-bold text-foreground mb-2">
                <span>Progress</span>
                <span>
                  {progress}% ({currentIndex}/{totalCards})
                </span>
              </div>
              <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden border border-border/40">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300 ease-in-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Info Row: Box Level & Timer */}
            <div className="pt-2 border-t border-border/40 flex items-center justify-between text-sm font-semibold text-foreground">
              <span className="bg-secondary/40 px-3 py-1 rounded-full text-xs font-bold">
                Box {currentCard.box_level}
              </span>
              {hasRevealedAnswer ? (
                <div className="flex items-center gap-1.5 text-foreground">
                  <Timer className="w-4 h-4" />
                  <span className="font-bold">{formattedTime}</span>
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">
                  Click card or Answer
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-border/40">
              {!hasRevealedAnswer ? (
                <Button
                  variant="default"
                  size="lg"
                  className="w-full h-14 rounded-full text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={handleAnswerClick}
                >
                  Answer
                </Button>
              ) : (
                <div className="flex flex-col gap-3">
                  <Button
                    variant="default"
                    size="lg"
                    className="w-full h-14 rounded-full text-base font-bold flex items-center justify-center gap-2 bg-success text-success-foreground hover:bg-success/90"
                    onClick={() => submitAnswer(true)}
                    disabled={recording}
                  >
                    <Check className="w-5 h-5" />
                    <span>Correct</span>
                  </Button>
                  <Button
                    variant="destructive"
                    size="lg"
                    className="w-full h-14 rounded-full text-base font-bold flex items-center justify-center gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={() => submitAnswer(false)}
                    disabled={recording}
                  >
                    <X className="w-5 h-5" />
                    <span>Wrong</span>
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
