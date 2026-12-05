import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SubmitProposalForm } from '@/components/projects/submit/SubmitProposalForm';
import { SubmitProposalSuccess } from '@/components/projects/submit/SubmitProposalSuccess';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ROUTES } from '@/routes/paths';
import type { SubmitProposalData } from '@/types/projects.types';

/** Researcher only. Protected by <RoleGuard allowedRoles={['RESEARCHER']} /> in AppRouter. */
export function SubmitProposalPage() {
  const [submitted, setSubmitted] = useState<SubmitProposalData | null>(null);
  // A new key gives "Submit another" a fresh, empty form.
  const [formKey, setFormKey] = useState(0);

  const submitAnother = () => {
    setSubmitted(null);
    setFormKey((key) => key + 1);
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="space-y-4">
        <Link
          to={ROUTES.RESEARCHER_RESEARCH}
          className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ml-2' })}
        >
          <ArrowLeft />
          Back to my research
        </Link>
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Submit a research proposal</h1>
          <p className="text-sm text-muted-foreground">
            Send your research details and documents for review.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          {submitted ? (
            <SubmitProposalSuccess project={submitted} onSubmitAnother={submitAnother} />
          ) : (
            <SubmitProposalForm key={formKey} onSubmitted={setSubmitted} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
