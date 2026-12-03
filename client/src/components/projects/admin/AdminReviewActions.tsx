import { useState } from 'react';
import { CircleCheck, CircleX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProjectDetails } from '@/types/projects.types';
import { ApproveProposalDialog } from './ApproveProposalDialog';
import { RejectProposalDialog } from './RejectProposalDialog';

type Decision = 'approve' | 'reject';

/** Approve or reject. Render it only while the proposal is PENDING_ADMIN_APPROVAL. */
export function AdminReviewActions({ project }: { project: ProjectDetails }) {
  const [decision, setDecision] = useState<Decision | null>(null);
  const close = (open: boolean) => !open && setDecision(null);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Your decision</CardTitle>
          <CardDescription>Check the documents before you decide.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Button onClick={() => setDecision('approve')}>
            <CircleCheck />
            Approve and assign supervisor
          </Button>
          <Button variant="destructive" onClick={() => setDecision('reject')}>
            <CircleX />
            Reject proposal
          </Button>
        </CardContent>
      </Card>

      <ApproveProposalDialog project={project} open={decision === 'approve'} onOpenChange={close} />
      <RejectProposalDialog project={project} open={decision === 'reject'} onOpenChange={close} />
    </>
  );
}
