import { Button } from '@/components/ui/button';
import type { SignUpInput } from '@/schemas/auth.schema';
import { maskNationalId } from '@/utils/auth.utils';

interface SignUpReviewCardProps {
  values: Pick<SignUpInput, 'email' | 'fullName' | 'phone' | 'nationalId'>;
  onEdit: (step: number) => void;
}

export function SignUpReviewCard({ values, onEdit }: SignUpReviewCardProps) {
  const rows = [
    { label: 'Email', value: values.email, step: 0 },
    { label: 'Full name', value: values.fullName, step: 1 },
    { label: 'Phone', value: values.phone, step: 1 },
    { label: 'National ID', value: maskNationalId(values.nationalId), step: 1 },
  ];

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">Review your details</p>
      <dl className="divide-y rounded-lg border">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">{row.label}</dt>
              <dd className="truncate text-sm font-medium">{row.value || '—'}</dd>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => onEdit(row.step)}
            >
              Edit
            </Button>
          </div>
        ))}
      </dl>
    </div>
  );
}
