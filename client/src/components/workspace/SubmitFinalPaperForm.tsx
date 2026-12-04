import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { PdfUploadField } from '@/components/shared/PdfUploadField';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useSubmitFinalPaper } from '@/hooks/useProjects';
import { workspaceKeys } from '@/hooks/useWorkspace';
import { submitFinalPaperSchema, type SubmitFinalPaperInput } from '@/schemas/projects.schema';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/** Researcher only. Asks for a confirmation because the supervisor is notified of the submission. */
export function SubmitFinalPaperForm({ projectId }: { projectId: string }) {
  const queryClient = useQueryClient();
  const submitMutation = useSubmitFinalPaper();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const form = useForm<SubmitFinalPaperInput>({
    resolver: zodResolver(submitFinalPaperSchema),
    defaultValues: { title: '' },
    mode: 'onTouched',
  });

  const submit = async () => {
    try {
      await submitMutation.mutateAsync({ id: projectId, payload: form.getValues() });
      toast.success('Final paper submitted. Your supervisor will review it.');
      setConfirmOpen(false);
      form.reset({ title: '' });
      void queryClient.invalidateQueries({ queryKey: workspaceKeys.project(projectId) });
    } catch (error) {
      setConfirmOpen(false);
      toast.error(getResearchErrorMessage(error));
    }
  };

  return (
    <>
      <Form {...form}>
        <form className="space-y-4" noValidate onSubmit={form.handleSubmit(() => setConfirmOpen(true))}>
          <PdfUploadField
            control={form.control}
            name="finalPaperDoc"
            label="Final paper"
            disabled={submitMutation.isPending}
          />

          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title (optional)</FormLabel>
                <FormControl>
                  <Input placeholder="Defaults to the file name" disabled={submitMutation.isPending} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={submitMutation.isPending}>
            <Upload />
            Submit for approval
          </Button>
        </form>
      </Form>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Submit the final paper?"
        description="Your supervisor will review it and either approve it or ask for changes. You can submit a new version if changes are requested."
        confirmLabel="Submit"
        isPending={submitMutation.isPending}
        onConfirm={() => void submit()}
      />
    </>
  );
}
