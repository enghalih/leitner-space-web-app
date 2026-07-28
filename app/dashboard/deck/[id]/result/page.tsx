import { Suspense } from "react";
import { BottomNav } from "@/components/shared/bottom-nav";
import { connection } from "next/server";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopHeader } from "@/components/shared/top-header";
import Link from "next/link";

async function ResultContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 max-w-md md:max-w-2xl lg:max-w-3xl md:ml-64 mx-auto">
      <TopHeader title="English Vocabulary" backHref="/dashboard" />

      <main className="flex-1 flex flex-col justify-center my-auto w-full max-w-lg mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground">
            You have finished <span className="text-primary">English Vocabulary</span> Deck!
          </h2>
        </div>

        <div className="bg-card text-card-foreground rounded-2xl border border-border/40 p-6 space-y-6">
          <div className="flex justify-between items-center font-bold">
            <span>Percentage</span>
            <span>80%</span>
          </div>

          <div className="flex justify-between items-center font-bold text-success">
            <span>Correct</span>
            <div className="flex items-center space-x-1">
              <Check className="w-5 h-5" />
              <span>80</span>
            </div>
          </div>

          <div className="flex justify-between items-center font-bold text-destructive">
            <span>Wrong</span>
            <div className="flex items-center space-x-1">
              <X className="w-5 h-5" />
              <span>20</span>
            </div>
          </div>

          <div className="flex justify-between items-center font-bold text-muted-foreground">
            <span>Average Time per Card</span>
            <span>01:20</span>
          </div>
        </div>

        <div>
          <Button asChild className="w-full h-14 rounded-full text-base font-bold" size="lg">
            <Link href="/dashboard">
              Back to Home
            </Link>
          </Button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ResultContent params={params} />
    </Suspense>
  );
}
