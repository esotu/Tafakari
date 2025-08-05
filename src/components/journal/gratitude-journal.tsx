'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { HeartHandshake } from 'lucide-react';
import Image from 'next/image';

export function GratitudeJournal() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-4">
           <Image src="https://placehold.co/80x80.png" alt="Cup of chai" width={80} height={80} className="rounded-lg" data-ai-hint="chai tea" />
           <div>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <HeartHandshake className="text-primary" />
              I'm Grateful For...
            </CardTitle>
            <CardDescription className="font-body">Acknowledge the good in your life.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Label htmlFor="gratitude-list" className="font-headline">List three things that brought you joy today.</Label>
        <Textarea id="gratitude-list" placeholder="1. The warm sun on my skin...&#10;2. A kind word from a friend...&#10;3. The taste of my morning chai..." className="mt-2 font-body" />
      </CardContent>
    </Card>
  );
}
