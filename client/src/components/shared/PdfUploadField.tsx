import { useRef, useState, type DragEvent } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { FileText, CloudUpload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { MAX_PDF_SIZE_MB } from '@/constants/projects.constants';
import { cn } from '@/lib/utils';
import { formatFileSize } from '@/utils/projects.utils';

interface PdfUploadFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  description?: string;
  disabled?: boolean;
}

/** One PDF file, picked by click or drag and drop. The form value is a `File` or `undefined`. */
export function PdfUploadField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  disabled = false,
}: PdfUploadFieldProps<T>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const file = field.value as File | undefined;

        const select = (next: File | undefined) => {
          field.onChange(next);
          // Marks the field as touched so it is validated right away.
          field.onBlur();
          // Allows picking the same file again after removing it.
          if (inputRef.current) inputRef.current.value = '';
        };

        const handleDrop = (event: DragEvent) => {
          event.preventDefault();
          setIsDragging(false);
          const dropped = event.dataTransfer.files[0];
          if (!disabled && dropped) select(dropped);
        };

        return (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                tabIndex={-1}
                disabled={disabled}
                onChange={(event) => {
                  const picked = event.target.files?.[0];
                  if (picked) select(picked);
                }}
              />
            </FormControl>

            {file ? (
              <div
                className={cn(
                  'flex items-center gap-3 rounded-lg border bg-muted/30 p-3',
                  fieldState.error && 'border-destructive'
                )}
              >
                <FileText className="size-5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  disabled={disabled}
                  onClick={() => select(undefined)}
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <button
                ref={field.ref}
                type="button"
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={cn(
                  'flex w-full flex-col items-center gap-2 rounded-lg border border-dashed px-4 py-6 text-center outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                  isDragging && 'border-primary bg-primary/5',
                  fieldState.error && 'border-destructive'
                )}
              >
                <CloudUpload className="size-6 text-muted-foreground" />
                <span className="text-sm font-medium">Choose a PDF or drop it here</span>
                <span className="text-xs text-muted-foreground">PDF only, up to {MAX_PDF_SIZE_MB} MB</span>
              </button>
            )}

            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
