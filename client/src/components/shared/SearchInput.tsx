import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchInputProps {
  /** The committed search term (e.g. from the URL). */
  value: string;
  onChange: (term: string) => void;
  placeholder: string;
  delay?: number;
}

/** Waits until the user stops typing before it reports the term. */
export function SearchInput({ value, onChange, placeholder, delay = 400 }: SearchInputProps) {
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
    <div className="relative w-full lg:max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        value={text}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="pl-9 pr-9"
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
