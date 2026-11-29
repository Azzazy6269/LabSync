import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Briefcase, Fingerprint, Mail, Phone, User } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Form } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { PasswordField } from '@/components/auth/fields/PasswordField';
import { RoleSelectField } from '@/components/auth/fields/RoleSelectField';
import { TextField } from '@/components/auth/fields/TextField';
import { SignUpReviewCard } from '@/components/auth/signup/SignUpReviewCard';
import { StepIndicator } from '@/components/auth/signup/StepIndicator';
import { ROUTES } from '@/routes/paths';
import { getErrorMessage, useSignUp } from '@/hooks/useAuth';
import { signUpSchema, type SignUpInput } from '@/schemas/auth.schema';
import { getFieldErrors } from '@/utils/auth.utils';

const STEPS = [
  { title: 'Account', description: 'your email and a password' },
  { title: 'Identity', description: 'who you are' },
  { title: 'Role', description: 'what you do in the lab' },
];

const STEP_FIELDS: (keyof SignUpInput)[][] = [
  ['email', 'password', 'repeatPassword'],
  ['fullName', 'phone', 'nationalId'],
  ['jobTitle', 'role'],
];

const LAST_STEP = STEPS.length - 1;

export function SignUpForm() {
  const navigate = useNavigate();
  const signUp = useSignUp();
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
      repeatPassword: '',
      fullName: '',
      phone: '',
      nationalId: '',
      jobTitle: '',
      role: 'RESEARCHER',
    },
  });

  const goToStep = (next: number) => {
    setServerError(null);
    setStep(next);
  };

  const jumpToFirstInvalidStep = (fields: string[]) => {
    const index = STEP_FIELDS.findIndex((group) => group.some((field) => fields.includes(field)));
    if (index !== -1) setStep(index);
  };

  const handleNext = async () => {
    const valid = await form.trigger(STEP_FIELDS[step]);
    if (!valid) return;

    // The "passwords match" rule lives on the whole schema, so we also check it here.
    if (step === 0 && form.getValues('password') !== form.getValues('repeatPassword')) {
      form.setError('repeatPassword', { type: 'validate', message: 'Passwords do not match' });
      return;
    }
    goToStep(step + 1);
  };

  const onSubmit = (values: SignUpInput) => {
    setServerError(null);
    signUp.mutate(values, {
      onSuccess: (res) => {
        toast.success(res.message || 'Account created. Check your inbox for the code.');
        navigate(`${ROUTES.VERIFY_OTP}?email=${encodeURIComponent(values.email)}`);
      },
      onError: (error) => {
        const fieldErrors = getFieldErrors(error);
        if (fieldErrors) {
          const keys = Object.keys(fieldErrors).filter((key) => key in values);
          keys.forEach((key) =>
            form.setError(key as keyof SignUpInput, {
              type: 'server',
              message: fieldErrors[key]?.[0],
            })
          );
          jumpToFirstInvalidStep(keys);
        }
        setServerError(getErrorMessage(error));
      },
    });
  };

  const onInvalid = (errors: FieldErrors<SignUpInput>) =>
    jumpToFirstInvalidStep(Object.keys(errors));

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Pressing Enter on an early step moves forward instead of submitting everything.
    if (step < LAST_STEP) {
      void handleNext();
      return;
    }
    void form.handleSubmit(onSubmit, onInvalid)(event);
  };

  const values = form.watch();

  return (
    <Form {...form}>
      <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
        <StepIndicator steps={STEPS} current={step} />

        {serverError && (
          <AuthAlert tone="error" title="We couldn’t create your account">
            {serverError}
          </AuthAlert>
        )}

        <div
          key={step}
          className="space-y-5 animate-in fade-in-0 slide-in-from-right-2 duration-300"
        >
          {step === 0 && (
            <>
              <TextField
                control={form.control}
                name="email"
                label="Email"
                type="email"
                icon={Mail}
                placeholder="name@university.edu.eg"
                autoComplete="email"
                autoFocus
              />
              <PasswordField
                control={form.control}
                name="password"
                label="Password"
                autoComplete="new-password"
                showStrength
                showRequirements
              />
              <PasswordField
                control={form.control}
                name="repeatPassword"
                label="Confirm password"
                autoComplete="new-password"
              />
            </>
          )}

          {step === 1 && (
            <>
              <TextField
                control={form.control}
                name="fullName"
                label="Full name"
                icon={User}
                placeholder="As it appears on your ID"
                autoComplete="name"
                autoFocus
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  control={form.control}
                  name="phone"
                  label="Phone"
                  icon={Phone}
                  placeholder="01XXXXXXXXX"
                  inputMode="numeric"
                  maxLength={11}
                  digitsOnly
                  autoComplete="tel"
                  description="11 digits, starting with 01."
                />
                <TextField
                  control={form.control}
                  name="nationalId"
                  label="National ID"
                  icon={Fingerprint}
                  placeholder="14 digits"
                  inputMode="numeric"
                  maxLength={14}
                  digitsOnly
                  description="As shown on your national ID card."
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <TextField
                control={form.control}
                name="jobTitle"
                label="Job title"
                icon={Briefcase}
                placeholder="e.g. Research assistant"
                autoComplete="organization-title"
                autoFocus
              />
              <RoleSelectField control={form.control} />
              <SignUpReviewCard values={values} onEdit={goToStep} />

              <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
                <Checkbox
                  id="confirm-details"
                  checked={confirmed}
                  onCheckedChange={(checked) => setConfirmed(checked === true)}
                  className="mt-0.5"
                />
                <Label
                  htmlFor="confirm-details"
                  className="text-sm font-normal leading-relaxed text-muted-foreground"
                >
                  These details are accurate. I understand an administrator will review my
                  account before I can sign in.
                </Label>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={() => goToStep(step - 1)}>
              <ArrowLeft />
              Back
            </Button>
          )}

          {step < LAST_STEP ? (
            <Button key="next" type="button" className="flex-1" onClick={handleNext}>
              Continue
              <ArrowRight />
            </Button>
          ) : (
            <SubmitButton
              key="submit"
              className="flex-1"
              isLoading={signUp.isPending}
              loadingText="Creating account…"
              disabled={!confirmed}
            >
              Create account
            </SubmitButton>
          )}
        </div>
      </form>
    </Form>
  );
}
