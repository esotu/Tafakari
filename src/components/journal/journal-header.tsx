import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';

export function JournalHeader() {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card">
      <div>
        <h1 className="text-3xl font-headline text-primary">Tafakari</h1>
        <p className="text-muted-foreground font-body hidden sm:block">Karibu, friend. A new day for reflection awaits.</p>
      </div>
      <div className="flex items-center gap-4">
        {/* Dark mode toggle can be implemented here */}
        {/* <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button> */}
        <Avatar>
          <AvatarImage src="https://placehold.co/40x40.png" alt="User avatar" data-ai-hint="woman smiling" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
