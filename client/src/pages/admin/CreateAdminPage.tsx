import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CircleCheck } from 'lucide-react';
import { RoleBadge } from '@/components/auth/profile/RoleBadge';
import { StatusBadge } from '@/components/auth/profile/StatusBadge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CreateAdminForm } from '@/components/users/create-admin/CreateAdminForm';
import { ROUTES } from '@/routes/paths';
import type { User } from '@/types/auth.types';

/** Admin only. The route is protected by <RoleGuard allowedRoles={['ADMIN']} /> in AppRouter. */
export function CreateAdminPage() {
  const [created, setCreated] = useState<User | null>(null);
  // A new key gives "Create another admin" a fresh, empty form.
  const [formKey, setFormKey] = useState(0);

  const createAnother = () => {
    setCreated(null);
    setFormKey((key) => key + 1);
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="space-y-4">
        <Link
          to={ROUTES.ADMIN_USERS}
          className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ml-2' })}
        >
          <ArrowLeft />
          Back to users
        </Link>
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Create an admin account</h1>
          <p className="text-sm text-muted-foreground">
            Only administrators can create other administrators.
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          {created ? (
            <CreatedAdminSummary user={created} onCreateAnother={createAnother} />
          ) : (
            <CreateAdminForm key={formKey} onCreated={setCreated} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function CreatedAdminSummary({
  user,
  onCreateAnother,
}: {
  user: User;
  onCreateAnother: () => void;
}) {
  // Describe what the API actually returned instead of assuming the account is ready.
  const isReady = user.status === 'APPROVED' && user.isEmailVerified;

  return (
    <div className="space-y-6 animate-in fade-in-0 duration-500">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CircleCheck className="size-6" />
        </span>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Admin account created</h2>
          <p className="text-sm text-muted-foreground">
            {isReady
              ? `${user.fullName} can sign in with ${user.email} and the password you set.`
              : `${user.fullName}’s account was created. Check its status below before they sign in.`}
          </p>
        </div>
      </div>

      <dl className="divide-y rounded-lg border text-sm">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Name</dt>
          <dd className="font-medium">{user.fullName}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Email</dt>
          <dd className="truncate font-medium">{user.email}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Role</dt>
          <dd>
            <RoleBadge role={user.role} />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Status</dt>
          <dd>
            <StatusBadge status={user.status} />
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to={`${ROUTES.ADMIN_USERS}?q=${encodeURIComponent(user.email)}`}
          className={buttonVariants({ className: 'flex-1' })}
        >
          Open user management
        </Link>
        <Button variant="outline" className="flex-1" onClick={onCreateAnother}>
          Create another admin
        </Button>
      </div>
    </div>
  );
}
