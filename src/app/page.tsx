import Link from 'next/link';
import { AiPrompts } from '@/components/journal/ai-prompts';
import { DailyChallenge } from '@/components/journal/daily-challenge';
import { DailyHighlight } from '@/components/journal/daily-highlight';
import { GratitudeJournal } from '@/components/journal/gratitude-journal';
import { JournalHeader } from '@/components/journal/journal-header';
import { LessonOfTheDay } from '@/components/journal/lesson-of-the-day';
import { MoodTracker } from '@/components/journal/mood-tracker';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <JournalHeader />
      <main className="flex-1 p-4 md:p-8">
        <div className="grid gap-6 md:gap-8 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          <div className="lg:col-span-1 xl:col-span-1 space-y-6">
            <MoodTracker />
            <GratitudeJournal />
          </div>

          <div className="lg:col-span-1 xl:col-span-1 space-y-6">
            <DailyHighlight />
            <DailyChallenge />
          </div>

          <div className="lg:col-span-2 xl:col-span-1 lg:flex lg:flex-col lg:space-y-6">
            <LessonOfTheDay />
            <AiPrompts />
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="font-headline text-lg">
            Save Today's Reflection
          </Button>
        </div>
        <div className="mt-8 text-center">
          <Link href="/login" className="text-primary hover:underline font-bold">
            Go to Login Page <ArrowRight className="inline h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
