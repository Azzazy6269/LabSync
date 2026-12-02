import { Ellipsis, Eye, ShieldCheck, Trash2 } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { USER_ACTIONS, type UserActionKey } from '@/constants/users.constants';
import type { UserItem } from '@/types/users.types';
import { getStatusActions } from '@/utils/users.utils';

interface UserActionsMenuProps {
  user: UserItem;
  isSelf: boolean;
  onView: () => void;
  onChangeRole: () => void;
  onAction: (action: UserActionKey) => void;
}

export function UserActionsMenu({
  user,
  isSelf,
  onView,
  onChangeRole,
  onAction,
}: UserActionsMenuProps) {
  const statusActions = getStatusActions(user.status);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${user.fullName}`}
        className={buttonVariants({ variant: 'ghost', size: 'icon' })}
      >
        <Ellipsis className="size-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={onView}>
            <Eye />
            View details
          </DropdownMenuItem>
          <DropdownMenuItem disabled={isSelf} onClick={onChangeRole}>
            <ShieldCheck />
            Change role
          </DropdownMenuItem>
        </DropdownMenuGroup>

        {statusActions.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {statusActions.map((key) => {
                const config = USER_ACTIONS[key];
                const Icon = config.icon;
                return (
                  <DropdownMenuItem
                    key={key}
                    disabled={isSelf && config.destructive}
                    onClick={() => onAction(key)}
                  >
                    <Icon />
                    {config.label}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
          </>
        )}

        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            className="text-destructive"
            disabled={isSelf}
            onClick={() => onAction('delete')}
          >
            <Trash2 />
            Delete user
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
