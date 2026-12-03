import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FlaskConical, Type } from 'lucide-react';
import { toast } from 'sonner';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { TextField } from '@/components/auth/fields/TextField';
import { PdfUploadField } from '@/components/shared/PdfUploadField';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { SCIENTIFIC_FIELD_SUGGESTIONS } from '@/constants/projects.constants';
import { useSubmitProposal } from '@/hooks/useProjects';
import { submitProposalSchema, type SubmitProposalInput } from '@/schemas/projects.schema';
import type { SubmitProposalData } from '@/types/projects.types';
import { getResearchErrorMessage } from '@/utils/projects.utils';

interface SubmitProposalFormProps {
  onSubmitted: (data: SubmitProposalData) => void;
}

const FIELD_LIST_ID = 'scientific-field-suggestions';

export function SubmitProposalForm({ onSubmitted }: SubmitProposalFormProps) {
  const submitProposal = useSubmitProposal();
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const form = useForm<SubmitProposalInput>({
    resolver: zodResolver(submitProposalSchema),
    mode: 'onTouched',
    defaultValues: {
      title: '',
      field: '',
      description: '',
    },
  });

  const isSubmitting = submitProposal.isPending;

  const onSubmit = (values: SubmitProposalInput) => {
    setServerError(null);
    submitProposal.mutate(values, {
      onSuccess: (res) => {
        toast.success('Your research proposal was submitted.');
        onSubmitted(res.data);
      },
      onError: (error) => setServerError(getResearchErrorMessage(error)),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <AuthAlert tone="info" title="Before you submit">
          Have the signed university approval and the fee receipt ready as PDF files. An
          administrator reviews them before a supervisor is assigned.
        </AuthAlert>

        {serverError && (
          <AuthAlert tone="error" title="Couldn’t submit the proposal">
            {serverError}
          </AuthAlert>
        )}

        <section className="space-y-5">
          <div>
            <h2 className="text-sm font-medium">Research details</h2>
            <p className="text-sm text-muted-foreground">What you plan to study.</p>
          </div>

          <TextField
            control={form.control}
            name="title"
            label="Research title"
            icon={Type}
            maxLength={255}
            dir="auto"
            autoComplete="off"
            autoFocus
          />

          <TextField
            control={form.control}
            name="field"
            label="Scientific field"
            icon={FlaskConical}
            placeholder="e.g. Bioinformatics"
            maxLength={100}
            list={FIELD_LIST_ID}
            autoComplete="off"
          />
          <datalist id={FIELD_LIST_ID}>
            {SCIENTIFIC_FIELD_SUGGESTIONS.map((suggestion) => (
              <option key={suggestion} value={suggestion} />
            ))}
          </datalist>

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea {...field} dir="auto" rows={6} className="min-h-32" />
                </FormControl>
                <FormDescription>
                  Summarize the problem, objectives and method. At least 10 characters.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </section>

        <Separator />

        <section className="space-y-5">
          <div>
            <h2 className="text-sm font-medium">Required documents</h2>
            <p className="text-sm text-muted-foreground">Both files are required.</p>
          </div>

          <PdfUploadField
            control={form.control}
            name="universityApprovalDoc"
            label="University approval"
            description="The signed approval that includes your supervisor’s name."
            disabled={isSubmitting}
          />
          <PdfUploadField
            control={form.control}
            name="feeReceiptDoc"
            label="Fee receipt"
            description="Proof that the research fees were paid."
            disabled={isSubmitting}
          />
        </section>

        <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
          <Checkbox
            id="confirm-proposal"
            checked={confirmed}
            onCheckedChange={(checked) => setConfirmed(checked === true)}
            className="mt-0.5"
          />
          <Label
            htmlFor="confirm-proposal"
            className="text-sm font-normal leading-relaxed text-muted-foreground"
          >
            The details are correct and the attached documents are genuine.
          </Label>
        </div>

        <SubmitButton
          className="w-full"
          isLoading={isSubmitting}
          loadingText="Uploading and submitting…"
          disabled={!confirmed}
        >
          Submit proposal
        </SubmitButton>
      </form>
    </Form>
  );
}
