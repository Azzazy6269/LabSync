import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface UserSearchInputProps {
  /** The committed search term (from the URL). */
  value: string;
  onChange: (value: string) => void;
  delay?: number;
}

/** Waits until the user stops typing before it updates the list. */
export function UserSearchInput({ value, onChange, delay = 400 }: UserSearchInputProps) {
  const [text, setText] = useState(value);
  const timer = useRef<number | undefined>(undefined);

  // Follow outside changes, e.g. "Clear filters".
  useEffect(() => {
    window.clearTimeout(timer.current);
    setText((current) => (current.trim() === value ? current : value));
  }, [value]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleChange = (next: string) => {
    setText(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onChange(next.trim()), delay);
  };

  const handleClear = () => {
    window.clearTimeout(timer.current);
    setText('');
    onChange('');
  };

  return (
    <div className="relative w-full sm:max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        value={text}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Search by name, email or phone"
        aria-label="Search users"
        className="pl-9 pr-9 [&::-webkit-search-cancel-button]:hidden"
      />
      {text && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 size-7 -translate-y-1/2 text-muted-foreground"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
