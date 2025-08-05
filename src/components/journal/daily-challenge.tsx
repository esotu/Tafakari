'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Mountain } from 'lucide-react';
import Image from 'next/image';

const swahiliProverbs = [
  { value: 'haraka_haraka', label: 'Haraka haraka haina baraka.' },
  { value: 'akili_ni_mali', label: 'Akili ni mali.' },
  { value: 'haba_na_haba', label: 'Haba na haba hujaza kibaba.' },
  { value: 'umoja_ni_nguvu', label: 'Umoja ni nguvu, utengano ni udhaifu.' },
  { value: 'penye_nia', label: 'Penye nia pana njia.' },
];

export function DailyChallenge() {
  return (
    <Card className="shadow-lg">
       <CardHeader>
        <div className="flex items-center gap-4">
          <Image src="https://placehold.co/80x80.png" alt="Baobab tree" width={80} height={80} className="rounded-lg" data-ai-hint="baobab tree" />
          <div>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Mountain className="text-primary" />
              Today's Challenge
            </CardTitle>
            <CardDescription className="font-body">Reflect on a moment of difficulty.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="challenge-description" className="font-headline">Describe a challenge you faced today.</Label>
          <Textarea id="challenge-description" placeholder="What obstacle did you encounter? How did it make you feel?" className="mt-2 font-body" />
        </div>
        <div>
          <Label htmlFor="proverb-select" className="font-headline">Find wisdom in a proverb.</Label>
          <Select>
            <SelectTrigger id="proverb-select" className="w-full mt-2 font-body">
              <SelectValue placeholder="Select a Swahili proverb" />
            </SelectTrigger>
            <SelectContent>
              {swahiliProverbs.map((proverb) => (
                <SelectItem key={proverb.value} value={proverb.value} className="font-body">
                  {proverb.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
