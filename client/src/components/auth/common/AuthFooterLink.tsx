import { Link } from 'react-router-dom';

interface AuthFooterLinkProps {
  prompt: string;
  to: string;
  label: string;
}

export function AuthFooterLink({ prompt, to, label }: AuthFooterLinkProps) {
  return (
    <p className="text-center text-sm text-muted-foreground">
      {prompt}{' '}
      <Link
        to={to}
        className="font-medium text-foreground underline-offset-4 hover:underline"
      >
        {label}
      </Link>
    </p>
  );
}
