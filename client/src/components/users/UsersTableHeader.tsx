import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

const HEAD = 'h-11 px-4 text-xs font-medium text-muted-foreground';

export function UsersTableHeader() {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="hover:bg-transparent">
        <TableHead className={HEAD}>User</TableHead>
        <TableHead className={HEAD}>Role</TableHead>
        <TableHead className={HEAD}>Status</TableHead>
        <TableHead className={`${HEAD} hidden lg:table-cell`}>Job title</TableHead>
        <TableHead className={`${HEAD} hidden xl:table-cell`}>Joined</TableHead>
        <TableHead className={`${HEAD} w-14 text-right`}>
          <span className="sr-only">Actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}
