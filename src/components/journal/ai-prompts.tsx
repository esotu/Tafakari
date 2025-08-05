'use client';

import { getAIPrompt } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Wand2 } from 'lucide-react';
import { useEffect, useState, useTransition } from 'react';

export function AiPrompts() {
  const [prompt, setPrompt] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const fetchPrompt = () => {
    startTransition(async () => {
      // In a real app, this would be a summary of the user's recent entries.
      const result = await getAIPrompt({ pastEntries: 'I had a good day, feeling grateful for my family and the nice weather.' });
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else {
        setPrompt(result.prompt);
      }
    });
  };

  useEffect(() => {
    fetchPrompt();
  }, []);

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline text-xl flex items-center gap-2">
          <Sparkles className="text-primary" />
          A Spark for Your Thoughts
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="flex-grow">
          {isPending && !prompt ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground font-body">
              {prompt || "Click the button to get a new journaling prompt."}
            </blockquote>
          )}
        </div>
        <Button onClick={fetchPrompt} disabled={isPending} className="w-full mt-4 font-headline">
          <Wand2 className="mr-2 h-4 w-4" />
          {isPending ? 'Generating...' : 'Get a New Prompt'}
        </Button>
      </CardContent>
    </Card>
  );
}
