import { UserAuthForm } from '@/components/auth/user-auth-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-headline text-primary">Tafakari</h1>
        <p className="text-muted-foreground mt-2 font-body">
          Your daily reflection journal, grounded in the heart of Kenya.
        </p>
      </div>
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Welcome Back</CardTitle>
          <CardDescription className="font-body">Sign in or create an account to continue your journey.</CardDescription>
        </CardHeader>
        <CardContent>
          <UserAuthForm />
        </CardContent>
      </Card>
    </div>
  );
}
