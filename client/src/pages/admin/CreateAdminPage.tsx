import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
import { CreateAdminAside } from '@/components/users/create-admin/CreateAdminAside';
import {
  CreateAdminForm,
  type CreatedAdmin,
} from '@/components/users/create-admin/CreateAdminForm';
import { CreateAdminSuccess } from '@/components/users/create-admin/CreateAdminSuccess';
import { ROUTES } from '@/routes/paths';

/** Admin only. The route is protected by <RoleGuard allowedRoles={['ADMIN']} /> in AppRouter. */
export function CreateAdminPage() {
  const [created, setCreated] = useState<CreatedAdmin | null>(null);
  // Changing the key gives "Create another admin" a fresh, empty form.
  const [formKey, setFormKey] = useState(0);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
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
            Same steps as the public sign-up, with the administrator role already set.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Card>
          <CardContent className="p-6 sm:p-8">
            {created ? (
              <CreateAdminSuccess
                admin={created}
                onCreateAnother={() => {
                  setCreated(null);
                  setFormKey((key) => key + 1);
                }}
              />
            ) : (
              <CreateAdminForm key={formKey} onCreated={setCreated} />
            )}
          </CardContent>
        </Card>

        <aside>
          <CreateAdminAside />
        </aside>
      </div>
    </div>
  );
}
