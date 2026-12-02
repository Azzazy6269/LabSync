import { Check, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const POINTS = [
  'Admins approve, suspend and delete every account.',
  'They can change anyone’s role, including yours.',
  'Only admins can open this page.',
];

export function CreateAdminAside() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldAlert className="size-4 text-amber-600 dark:text-amber-400" />
          Before you continue
        </CardTitle>
        <CardDescription>Admin is the most powerful role in the workspace.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {POINTS.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              {point}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
