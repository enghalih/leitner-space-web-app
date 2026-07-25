import { Suspense } from "react";
import { connection } from "next/server";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopHeader } from "@/components/shared/top-header";
import Link from "next/link";

async function ResultContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;

  return (
    <div className="min-h-screen bg-secondary/30 flex flex-col">
      <TopHeader title="English Vocabulary" backHref="/dashboard" />
      
      <main className="flex-1 p-4 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold">
            You have finished <span className="text-primary">English Vocabulary</span> Deck!
          </h2>
        </div>

        <div className="bg-card text-card-foreground rounded-2xl shadow-sm border border-border p-6 space-y-6">
          <div className="flex justify-between items-center font-bold">
            <span>Percentage</span>
            <span>80%</span>
          </div>
          
          <div className="flex justify-between items-center font-bold text-[#22c55e]">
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
      </main>

      <div className="p-4 pb-8 mt-auto max-w-md mx-auto w-full">
        <Button asChild className="w-full h-14 rounded-xl text-base font-semibold shadow-sm" size="lg">
          <Link href="/dashboard">
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary/30" />}>
      <ResultContent params={params} />
    </Suspense>
  );
}
