import { useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import { toast } from 'sonner';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAdminAssignSupervisor } from '@/hooks/useProjects';
import type { ProjectDetails } from '@/types/projects.types';
import type { UserItem } from '@/types/users.types';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { SupervisorPicker } from './SupervisorPicker';

interface ApproveProposalDialogProps {
  project: ProjectDetails;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Approving a proposal and assigning its supervisor are one step in the API. */
export function ApproveProposalDialog({ project, open, onOpenChange }: ApproveProposalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Approve and assign a supervisor</DialogTitle>
          <DialogDescription>
            The research starts once the supervisor you choose acknowledges it.
          </DialogDescription>
        </DialogHeader>
        <ApproveForm project={project} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function ApproveForm({ project, onDone }: { project: ProjectDetails; onDone: () => void }) {
  const assignSupervisor = useAdminAssignSupervisor();
  const [supervisor, setSupervisor] = useState<UserItem | null>(null);

  const handleApprove = () => {
    if (!supervisor) return;
    assignSupervisor.mutate(
      { id: project.id, payload: { supervisorId: supervisor.id } },
      {
        onSuccess: () => {
          toast.success(`Proposal approved and assigned to ${supervisor.fullName}.`);
          onDone();
        },
      }
    );
  };

  return (
    <div className="min-w-0 space-y-4">
      {assignSupervisor.isError && (
        <AuthAlert tone="error" title="Couldn’t approve the proposal">
          {getResearchErrorMessage(assignSupervisor.error)}
        </AuthAlert>
      )}

      <SupervisorPicker
        selected={supervisor}
        onSelect={setSupervisor}
        disabled={assignSupervisor.isPending}
      />

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone} disabled={assignSupervisor.isPending}>
          Cancel
        </Button>
        <Button type="button" onClick={handleApprove} disabled={!supervisor || assignSupervisor.isPending}>
          {assignSupervisor.isPending && <LoaderCircle className="animate-spin" />}
          Approve and assign
        </Button>
      </DialogFooter>
    </div>
  );
}
