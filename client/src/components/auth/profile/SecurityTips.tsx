import { Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const TIPS = [
  'Use a password you don’t use on any other site.',
  'Never share a verification code, even with an administrator.',
  'Sign out when you’re on a shared lab computer.',
];

export function SecurityTips() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Keeping your account safe</CardTitle>
        <CardDescription>Three habits that prevent most account problems.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {TIPS.map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              {tip}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
