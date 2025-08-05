'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BookOpen } from 'lucide-react';

export function LessonOfTheDay() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center gap-2">
          <BookOpen className="text-primary" />
          Lesson of the Day
        </CardTitle>
        <CardDescription className="font-body">What is one thing you learned today?</CardDescription>
      </CardHeader>
      <CardContent>
        <Label htmlFor="lesson-description" className="font-headline">Today I learned that...</Label>
        <Textarea id="lesson-description" placeholder="It could be about yourself, others, or the world around you." className="mt-2 font-body" />
      </CardContent>
    </Card>
  );
}
