import { TONE_CLASSES } from '@/constants/auth.constants';
import type { DocumentType, ProjectStatus } from '@/types/projects.types';

export const MAX_PDF_SIZE_MB = 25;
export const MAX_PDF_SIZE_BYTES = MAX_PDF_SIZE_MB * 1024 * 1024;

export const PROJECTS_DEFAULT_PAGE_SIZE = 10;
export const PROJECTS_PAGE_SIZE_OPTIONS = [10, 20, 50];

/** In the order of the workflow. */
export const PROJECT_STATUS_VALUES: ProjectStatus[] = [
  'PENDING_ADMIN_APPROVAL',
  'PENDING_SUPERVISOR_ACKNOWLEDGEMENT',
  'IN_PROGRESS',
  'PENDING_FINAL_APPROVAL',
  'PUBLISHED',
  'REJECTED',
];

/** Statuses a supervisor can see: they are assigned only after the admin review. */
export const SUPERVISOR_STATUS_VALUES: ProjectStatus[] = [
  'PENDING_SUPERVISOR_ACKNOWLEDGEMENT',
  'IN_PROGRESS',
  'PENDING_FINAL_APPROVAL',
  'PUBLISHED',
];

export const PROJECT_STATUS_META: Record<ProjectStatus, { label: string; className: string }> = {
  PENDING_ADMIN_APPROVAL: { label: 'Under admin review', className: TONE_CLASSES.warning },
  PENDING_SUPERVISOR_ACKNOWLEDGEMENT: { label: 'Awaiting supervisor', className: TONE_CLASSES.warning },
  IN_PROGRESS: {
    label: 'In progress',
    className: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  PENDING_FINAL_APPROVAL: {
    label: 'Final review',
    className: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
  PUBLISHED: { label: 'Published', className: TONE_CLASSES.success },
  REJECTED: { label: 'Rejected', className: TONE_CLASSES.danger },
};

export const PROJECT_STATUS_TABS: { value: ProjectStatus | undefined; label: string }[] = [
  { value: undefined, label: 'All research' },
  ...PROJECT_STATUS_VALUES.map((value) => ({ value, label: PROJECT_STATUS_META[value].label })),
];

const DOCUMENT_TYPE_LABELS: Record<string, string> = {
  UNIVERSITY_APPROVAL: 'University approval',
  FEE_RECEIPT: 'Fee receipt',
  DRAFT_PAPER: 'Draft paper',
  FINAL_PAPER: 'Final paper',
};

export const getDocumentTypeLabel = (type: DocumentType): string =>
  DOCUMENT_TYPE_LABELS[type] ?? 'Document';

/** Suggestions only: the API accepts any text. */
export const SCIENTIFIC_FIELD_SUGGESTIONS = [
  'Artificial Intelligence',
  'Bioinformatics',
  'Biology',
  'Chemistry',
  'Computer Science',
  'Engineering',
  'Mathematics',
  'Medicine',
  'Pharmacy',
  'Physics',
];
