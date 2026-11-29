import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SignOutDialog } from './SignOutDialog';

export function SessionCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Session</CardTitle>
        <CardDescription>You’re signed in on this device.</CardDescription>
      </CardHeader>
      <CardContent>
        <SignOutDialog>
          <Button variant="outline" className="w-full">
            <LogOut />
            Sign out
          </Button>
        </SignOutDialog>
      </CardContent>
    </Card>
  );
}
