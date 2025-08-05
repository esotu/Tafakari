'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Sparkles } from 'lucide-react';

export function DailyHighlight() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center gap-2">
          <Sparkles className="text-primary" />
          Highlight of the Day
        </CardTitle>
        <CardDescription className="font-body">Capture your brightest moment. What did you see, hear, or feel?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="highlight-description" className="font-headline">Your highlight story</Label>
          <Textarea id="highlight-description" placeholder="Describe the best part of your day..." className="mt-2 font-body" />
        </div>
        <div>
          <Label htmlFor="highlight-photo" className="font-headline">Add a photo</Label>
          <div className="flex items-center gap-2 mt-2">
            <Input id="highlight-photo" type="file" className="flex-1 font-body" />
            <Button size="icon" variant="ghost">
              <Camera className="h-5 w-5 text-primary" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
