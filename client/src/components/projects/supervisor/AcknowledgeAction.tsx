import { useState } from 'react';
import { UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSupervisorAcknowledge } from '@/hooks/useProjects';
import type { ProjectDetails } from '@/types/projects.types';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/**
 * Render it only while the research is PENDING_SUPERVISOR_ACKNOWLEDGEMENT.
 * The supervisor can only acknowledge: they already signed the university approval.
 */
export function AcknowledgeAction({ project }: { project: ProjectDetails }) {
  const [open, setOpen] = useState(false);
  const acknowledge = useSupervisorAcknowledge();

  const handleConfirm = () => {
    acknowledge.mutate(
      { id: project.id, payload: { action: 'ACCEPT' } },
      {
        onSuccess: () => {
          toast.success('Assignment acknowledged. The research is now in progress.');
          setOpen(false);
        },
        onError: (error) => toast.error(getResearchErrorMessage(error)),
      }
    );
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Your acknowledgement</CardTitle>
          <CardDescription>
            Confirm that you will start working with {project.author.fullName}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={() => setOpen(true)}>
            <UserCheck />
            Acknowledge assignment
          </Button>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Acknowledge this assignment?"
        description={`The research moves to "In progress" and your work with ${project.author.fullName} starts.`}
        confirmLabel="Acknowledge"
        isPending={acknowledge.isPending}
        onConfirm={handleConfirm}
      />
    </>
  );
}
