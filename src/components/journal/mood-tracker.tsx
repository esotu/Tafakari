'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Angry, Frown, Meh, Smile } from 'lucide-react';

const moods = [
  { name: 'Happy', icon: <Smile className="h-6 w-6" />, color: 'text-green-500' },
  { name: 'Okay', icon: <Meh className="h-6 w-6" />, color: 'text-yellow-500' },
  { name: 'Sad', icon: <Frown className="h-6 w-6" />, color: 'text-blue-500' },
  { name: 'Angry', icon: <Angry className="h-6 w-6" />, color: 'text-red-500' },
];

const weatherMetaphors = [
    { value: 'mombasa', label: 'Sunny like Mombasa' },
    { value: 'limuru', label: 'Cloudy like Limuru' },
    { value: 'kericho', label: 'Rainy like Kericho' },
    { value: 'aberdares', label: 'Windy like the Aberdares' },
];

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-xl">How are you feeling today?</CardTitle>
        <CardDescription className="font-body">Check in with your emotions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="font-headline">Choose your mood</Label>
          <div className="flex justify-around mt-2">
            {moods.map((mood) => (
              <Button
                key={mood.name}
                variant="ghost"
                size="icon"
                className={cn('h-16 w-16 rounded-full flex flex-col gap-1', mood.color, selectedMood === mood.name && 'bg-accent border-2 border-primary')}
                onClick={() => setSelectedMood(mood.name)}
              >
                {mood.icon}
                <span className="text-xs">{mood.name}</span>
              </Button>
            ))}
          </div>
        </div>

        <div>
           <Label htmlFor="weather-metaphor" className="font-headline">What's the weather in your mind?</Label>
            <Select>
              <SelectTrigger id="weather-metaphor" className="w-full mt-2 font-body">
                <SelectValue placeholder="Select a metaphor..." />
              </SelectTrigger>
              <SelectContent>
                {weatherMetaphors.map((metaphor) => (
                    <SelectItem key={metaphor.value} value={metaphor.value} className="font-body">
                        {metaphor.label}
                    </SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>

        <div>
            <Label htmlFor="mood-slider" className="font-headline">On a scale of 1-10</Label>
            <div className="flex items-center gap-4 mt-2">
                <span className="font-body text-sm">1</span>
                <Slider id="mood-slider" defaultValue={[5]} min={1} max={10} step={1} />
                <span className="font-body text-sm">10</span>
            </div>
        </div>

        <div>
            <Label htmlFor="mood-description" className="font-headline">Care to explain?</Label>
            <Textarea id="mood-description" placeholder="A few words about why you're feeling this way..." className="mt-2 font-body"/>
        </div>

      </CardContent>
    </Card>
  );
}
