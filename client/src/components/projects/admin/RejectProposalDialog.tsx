import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useAdminReject } from '@/hooks/useProjects';
import { adminRejectSchema, type AdminRejectInput } from '@/schemas/projects.schema';
import type { ProjectDetails } from '@/types/projects.types';
import { getResearchErrorMessage } from '@/utils/projects.utils';

interface RejectProposalDialogProps {
  project: ProjectDetails;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RejectProposalDialog({ project, open, onOpenChange }: RejectProposalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reject proposal</DialogTitle>
          <DialogDescription>
            Rejection is permanent. The researcher is notified and sees your reason.
          </DialogDescription>
        </DialogHeader>
        <RejectForm project={project} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

function RejectForm({ project, onDone }: { project: ProjectDetails; onDone: () => void }) {
  const rejectProposal = useAdminReject();
  const form = useForm<AdminRejectInput>({
    resolver: zodResolver(adminRejectSchema),
    defaultValues: { rejectionReason: '' },
  });

  const onSubmit = (values: AdminRejectInput) => {
    rejectProposal.mutate(
      { id: project.id, payload: values },
      {
        onSuccess: () => {
          toast.success('Proposal rejected.');
          onDone();
        },
      }
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="min-w-0 space-y-4">
        {rejectProposal.isError && (
          <AuthAlert tone="error" title="Couldn’t reject the proposal">
            {getResearchErrorMessage(rejectProposal.error)}
          </AuthAlert>
        )}

        <FormField
          control={form.control}
          name="rejectionReason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reason for rejection</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  dir="auto"
                  rows={5}
                  disabled={rejectProposal.isPending}
                  placeholder="Explain what is missing or incorrect"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onDone} disabled={rejectProposal.isPending}>
            Cancel
          </Button>
          <SubmitButton isLoading={rejectProposal.isPending} loadingText="Rejecting…">
            Reject proposal
          </SubmitButton>
        </DialogFooter>
      </form>
    </Form>
  );
}
