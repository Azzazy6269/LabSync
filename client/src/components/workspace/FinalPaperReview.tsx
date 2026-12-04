import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Check, LoaderCircle, MessageSquareWarning, X } from 'lucide-react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useFinalApproval, useRequestChanges } from '@/hooks/useProjects';
import { workspaceKeys } from '@/hooks/useWorkspace';
import { requestChangesSchema } from '@/schemas/projects.schema';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/** Supervisor only: approve the final paper or ask the researcher for changes. */
export function FinalPaperReview({ projectId }: { projectId: string }) {
  const queryClient = useQueryClient();
  const approveMutation = useFinalApproval();
  const changesMutation = useRequestChanges();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [changesOpen, setChangesOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const refresh = () => queryClient.invalidateQueries({ queryKey: workspaceKeys.project(projectId) });

  const approve = async () => {
    try {
      await approveMutation.mutateAsync({ id: projectId, payload: { decision: 'APPROVE' } });
      toast.success('Final paper approved. It will be added to the lab knowledge base.');
      setConfirmOpen(false);
      void refresh();
    } catch (error) {
      setConfirmOpen(false);
      toast.error(getResearchErrorMessage(error));
    }
  };

  const requestChanges = async () => {
    const parsed = requestChangesSchema.safeParse({ feedback });
    if (!parsed.success) {
      setFeedbackError(parsed.error.issues[0]?.message ?? 'Write your feedback first.');
      return;
    }
    try {
      await changesMutation.mutateAsync({ id: projectId, payload: parsed.data });
      toast.success('Changes requested. The researcher can submit a new version.');
      setChangesOpen(false);
      setFeedback('');
      void refresh();
    } catch (error) {
      toast.error(getResearchErrorMessage(error));
    }
  };

  const busy = approveMutation.isPending || changesMutation.isPending;

  return (
    <div className="space-y-3">
      {changesOpen ? (
        <div className="space-y-2">
          <Textarea
            value={feedback}
            autoFocus
            rows={4}
            placeholder="Explain what the researcher should change…"
            aria-label="Feedback for the researcher"
            aria-invalid={Boolean(feedbackError)}
            disabled={changesMutation.isPending}
            onChange={(event) => {
              setFeedback(event.target.value);
              setFeedbackError(null);
            }}
          />
          {feedbackError && <p className="text-sm text-destructive">{feedbackError}</p>}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={changesMutation.isPending}
              onClick={() => {
                setChangesOpen(false);
                setFeedbackError(null);
              }}
            >
              <X />
              Cancel
            </Button>
            <Button type="button" size="sm" disabled={changesMutation.isPending} onClick={() => void requestChanges()}>
              {changesMutation.isPending ? <LoaderCircle className="animate-spin" /> : <MessageSquareWarning />}
              Send feedback
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <Button type="button" disabled={busy} onClick={() => setConfirmOpen(true)}>
            <Check />
            Approve
          </Button>
          <Button type="button" variant="outline" disabled={busy} onClick={() => setChangesOpen(true)}>
            <MessageSquareWarning />
            Request changes
          </Button>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Approve the final paper?"
        description="The research will be published and its paper added to the lab knowledge base. This can’t be undone."
        confirmLabel="Approve"
        isPending={approveMutation.isPending}
        onConfirm={() => void approve()}
      />
    </div>
  );
}
