import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function UsersTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>User</TableHead>
        <TableHead>Role</TableHead>
        <TableHead>Status</TableHead>
        <TableHead className="hidden lg:table-cell">Job title and phone</TableHead>
        <TableHead className="hidden md:table-cell">Joined</TableHead>
        <TableHead className="w-12 text-right">
          <span className="sr-only">Actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}
