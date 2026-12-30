import type { ReactNode, MouseEvent, ChangeEvent, FormEvent } from 'react';

/** Showcase-only: forces a visual state for documentation. Real hover/focus/press come from the browser. */
type ForcedState = 'hover' | 'pressed' | 'focus';

export interface ButtonProps {
  /** primary: the one main action in a view. secondary: everything else. danger: destructive actions only. */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Sets aria-disabled, not the disabled attribute: the button stays focusable and announced. Explain why nearby and point aria-describedby at it with disabledReasonId. */
  disabled?: boolean;
  /** Shows a spinner, keeps the width the button had (so change the label to "Saving…"), blocks repeat clicks, sets aria-busy. */
  loading?: boolean;
  /** id of the text that explains why the button is unavailable. */
  disabledReasonId?: string;
  /** Leading icon slot (16px, decorative: give it aria-hidden). */
  leading?: ReactNode;
  /** Trailing icon slot (16px). */
  trailing?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
  /** Required for an icon-only button: the name screen readers announce. */
  'aria-label'?: string;
  state?: ForcedState;
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** A specific verb + object: "Save changes", not "OK". */
  children: ReactNode;
}

export interface TextFieldProps {
  /** Always visible. Placeholder never replaces it. */
  label: string;
  /** Format hint or context, shown under the field. */
  helper?: string;
  /** Replaces helper while present; sets aria-invalid. Say what happened and how to fix it. */
  error?: string;
  /** Word put before error messages, for translation. Default "Error:"; "" leaves it out. */
  errorPrefix?: string;
  optional?: boolean;
  required?: boolean;
  type?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  autoComplete?: string;
  disabled?: boolean;
  /** Read-only stays focusable and copyable; prefer it to disabled for values the user can't change. */
  readOnly?: boolean;
  /** Leading slot: a decorative 16px icon. */
  leading?: ReactNode;
  /** Trailing slot: icon or icon button (e.g. show password, 24×24 target). */
  trailing?: ReactNode;
  state?: 'hover' | 'focus';
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export interface CheckboxProps {
  label: ReactNode;
  description?: ReactNode;
  /** 'mixed' renders the indeterminate state for a parent of a partly checked group. */
  checked?: boolean | 'mixed';
  defaultChecked?: boolean;
  disabled?: boolean;
  state?: 'hover' | 'focus';
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export interface ToggleProps {
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  /** While the change is saving: knob shows a spinner, further flips are ignored. */
  loading?: boolean;
  state?: 'hover' | 'focus';
  onChange?: (on: boolean) => void;
}

export interface BadgeProps {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  dot?: boolean;
  /** The status in words. Color is never the only signal. */
  children: ReactNode;
}

export interface AlertProps {
  /** danger is announced immediately (role="alert"); the rest politely (role="status"). */
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: ReactNode;
  children?: ReactNode;
  /** Actions slot: one or two secondary Buttons. */
  actions?: ReactNode;
  /** Shows a 24×24 dismiss button. Omit for alerts the user must resolve. */
  onDismiss?: () => void;
  dismissLabel?: string;
}

export interface TabItem { label: ReactNode; count?: number; content?: ReactNode; }
export interface TabsProps {
  items: TabItem[];
  /** Accessible name for the tablist. */
  label: string;
  selected?: number;
  defaultSelected?: number;
  onChange?: (index: number) => void;
}

export interface CardProps {
  title?: ReactNode;
  /** Heading level for the title, to fit the page outline. Default 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Accessible name when there is no visible title. */
  label?: string;
  /** Header actions slot. */
  actions?: ReactNode;
  /** Footer slot: right-aligned Buttons. */
  footer?: ReactNode;
  /** Body slot. */
  children?: ReactNode;
}

export declare function Button(props: ButtonProps): JSX.Element;
export declare function TextField(props: TextFieldProps): JSX.Element;
export declare function Checkbox(props: CheckboxProps): JSX.Element;
export declare function Toggle(props: ToggleProps): JSX.Element;
export declare function Badge(props: BadgeProps): JSX.Element;
export declare function Alert(props: AlertProps): JSX.Element;
export declare function Tabs(props: TabsProps): JSX.Element;
export declare function Card(props: CardProps): JSX.Element;

export type IconName = 'chevron-down' | 'chevron-up' | 'chevron-left' | 'chevron-right' | 'chevrons-up-down' | 'arrow-left' | 'arrow-right' | 'arrow-up' | 'arrow-down' | 'trend-up' | 'trend-down' | 'plus' | 'minus' | 'close' | 'check' | 'menu' | 'more-horizontal' | 'more-vertical' | 'search' | 'filter' | 'sort' | 'refresh' | 'external-link' | 'download' | 'upload' | 'copy' | 'edit' | 'trash' | 'settings' | 'bell' | 'user' | 'users' | 'home' | 'folder' | 'file' | 'chart-bar' | 'calendar' | 'clock' | 'mail' | 'lock' | 'eye' | 'eye-off' | 'link' | 'info' | 'check-circle' | 'alert-triangle' | 'alert-circle' | 'help-circle' | 'star' | 'panel-left' | 'log-out' | 'sun' | 'moon' | 'grid' | 'list' | 'image' | 'send';
export interface IconProps {
  name: IconName;
  /** 16 (default, 1.5px stroke) or 24 (2px stroke). */
  size?: 16 | 24;
  /** Only for a standalone icon that carries meaning on its own; renders role="img" with this name. Leave out next to a text label. */
  label?: string;
  className?: string;
}
export declare function Icon(props: IconProps): JSX.Element;

export interface SelectOption { value: string; label: string; disabled?: boolean; }
export interface SelectProps {
  /** Always visible. */
  label: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  /** First, disabled option shown until something is chosen ("Choose a time zone"). */
  placeholder?: string;
  helper?: string;
  /** Replaces helper while present; sets aria-invalid. */
  error?: string;
  /** Word put before error messages, for translation. Default "Error:"; "" leaves it out. */
  errorPrefix?: string;
  optional?: boolean;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  /** Choosing never submits or navigates on its own (WCAG 3.2.2). */
  onChange?: (value: string, e: ChangeEvent<HTMLSelectElement>) => void;
}
/** Native <select>: platform picker on mobile, keyboard and type-ahead for free. Use Combobox when people need to search. */
export declare function Select(props: SelectProps): JSX.Element;

export interface ComboboxOption { value: string; label: string; description?: string; }
export interface ComboboxProps {
  label: string;
  options: ComboboxOption[];
  /** The chosen option's value, or null for none. */
  value?: string | null;
  defaultValue?: string | null;
  placeholder?: string;
  helper?: string;
  error?: string;
  /** Word put before error messages, for translation. Default "Error:"; "" leaves it out. */
  errorPrefix?: string;
  optional?: boolean;
  disabled?: boolean;
  /** Shown and announced when nothing matches. Default "No matches". */
  emptyText?: string;
  /** Error shown when people leave text that matches no option. Default "Choose an option from the list, or clear this field." */
  unmatchedText?: string;
  /** value is null both when the field is empty and when its text matches no option. In the second case info.unmatched holds the text: don't save then. */
  onChange?: (value: string | null, option: ComboboxOption | null, info?: { unmatched: string }) => void;
}
/** WAI-ARIA 1.2 combobox: type to filter, arrows move, Enter chooses, Esc closes then clears. Typed text that matches nothing stays on blur, with an error and a null value. */
export declare function Combobox(props: ComboboxProps): JSX.Element;

export interface ModalProps {
  open: boolean;
  /** Called with why it closed. Close it by setting open to false. */
  onClose?: (reason: 'escape' | 'backdrop' | 'close') => void;
  /** Names the dialog (aria-labelledby). For a destructive confirmation, name the object: "Delete Checkout redesign?" */
  title: ReactNode;
  /** Short consequence text, read with the title (aria-describedby). */
  description?: ReactNode;
  /** Body slot. */
  children?: ReactNode;
  /** Footer slot: Buttons, cancel first, main action last. Stacks full-width under 480px. */
  footer?: ReactNode;
  /** narrow 400, default 480, wide 640. */
  width?: 'narrow' | 'default' | 'wide';
  /** false: no close button, Esc and backdrop do nothing. Use only when a choice is required. */
  dismissible?: boolean;
  /** Default: the backdrop closes the dialog unless it holds a form field or a danger button. */
  closeOnBackdrop?: boolean;
  /** Where focus goes on open. Default: the first field or button in the body, then the footer, then Close. */
  initialFocusRef?: { current: HTMLElement | null };
  closeLabel?: string;
}
/** Native <dialog> with showModal(): page behind is inert, Tab wraps inside, Esc closes, focus returns to the trigger. */
export declare function Modal(props: ModalProps): JSX.Element;

export interface TableColumn<Row = any> {
  key: string;
  /** Plain text: also used for sort announcements and stacked-card labels. */
  header: string;
  /** end: right-aligned with tabular figures, for numbers. */
  align?: 'start' | 'end';
  sortable?: boolean;
  width?: string | number;
  render?: (row: Row) => ReactNode;
}
export interface TableProps<Row = any> {
  /** Names the table. Required; hide it visually with captionHidden if a heading already says it. */
  caption: string;
  captionHidden?: boolean;
  /** The first column identifies the row: it becomes the row header, the sticky column in Scroll and the card title in Stacked. */
  columns: TableColumn<Row>[];
  rows: Row[];
  /** Key of the unique id field. Default "id". */
  rowKey?: string;
  sort?: { key: string; direction: 'ascending' | 'descending' };
  /** Sorting is yours: re-order rows when this fires. The change is announced. */
  onSortChange?: (sort: { key: string; direction: 'ascending' | 'descending' }) => void;
  selected?: Array<string | number>;
  /** Turns on row checkboxes and select-all (with a mixed state). */
  onSelectionChange?: (keys: Array<string | number>) => void;
  /** Name used for "Select <row>". Default: the first column's text. */
  rowLabel?: (row: Row) => string;
  /** Actions slot per row, e.g. an icon Button with aria-label "More actions for <row>". */
  rowActions?: (row: Row) => ReactNode;
  loading?: boolean;
  loadingRows?: number;
  /** Empty state: what goes here and one way to add it. */
  empty?: ReactNode;
  /** Count or pagination summary under the table ("Showing 4 of 24 projects"). */
  footer?: ReactNode;
  /** Below this container width the table switches layout. Default 640. */
  breakpoint?: number;
  /** scroll (default): columns kept, scrolls in a labeled region, first column sticky; for comparing across rows.
   *  stacked: a list of cards with every field labeled; for acting on one item at a time. */
  narrowLayout?: 'scroll' | 'stacked';
}
export declare function Table<Row = any>(props: TableProps<Row>): JSX.Element;

export interface ButtonGroupOption { value: string; label: string; disabled?: boolean; }
interface ButtonGroupBase {
  /** Names the group. Shown above it unless labelHidden. */
  label: string;
  labelHidden?: boolean;
  options: ButtonGroupOption[];
  /** Items share the container width equally. Use with Check in tight spaces so turning items on doesn't widen the group. */
  fill?: boolean;
  className?: string;
}
export interface ButtonGroupSingleProps extends ButtonGroupBase {
  /** One choice. Built as a radiogroup: arrow keys move and select, Tab leaves. Default. */
  type?: 'single';
  value?: string | null;
  defaultValue?: string | null;
  /** Single choice always shows weight; 'check' is ignored with a console warning (a check suggests several can be on). */
  indicator?: 'weight';
  onChange?: (value: string, option: ButtonGroupOption) => void;
}
export interface ButtonGroupMultipleProps extends ButtonGroupBase {
  /** Independent toggles with aria-pressed, each in the Tab order. */
  type: 'multiple';
  value?: string[];
  defaultValue?: string[];
  /** Default 'check'. */
  indicator?: 'check' | 'weight';
  onChange?: (value: string[], option: ButtonGroupOption) => void;
}
export type ButtonGroupProps = ButtonGroupSingleProps | ButtonGroupMultipleProps;
export declare function ButtonGroup(props: ButtonGroupProps): JSX.Element;

/* ---------------------------------------------------------------------------
 * Added in 0.3.0: layout, navigation, data display, feedback and overlays.
 * ------------------------------------------------------------------------- */

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
/** An Icon name from the kit, or your own 16px node. */
type IconSlot = string | ReactNode;

// ---- Layout

export interface DividerProps {
  /** Text in the middle of the line ("or"). */
  label?: ReactNode;
  /** A control in the middle of the line, e.g. a "Show more" Button. Ignored when label is set. */
  action?: ReactNode;
  /** Decorative by default (aria-hidden). Set false when the break carries meaning and should be announced as a separator. */
  decorative?: boolean;
  className?: string;
}
export declare function Divider(props: DividerProps): JSX.Element;

export interface ContainerProps {
  /** narrow 640px (forms, reading), default 1024px, wide 1280px (data). */
  width?: 'narrow' | 'default' | 'wide';
  /** Element to render. Default 'div'. */
  as?: string;
  className?: string;
  children?: ReactNode;
}
export declare function Container(props: ContainerProps): JSX.Element;

export interface MediaObjectProps {
  /** Avatar or thumbnail. */
  media: ReactNode;
  title?: ReactNode;
  /** Top (default) keeps media with the first line of long text; center suits one-line rows. */
  align?: 'top' | 'center';
  className?: string;
  children?: ReactNode;
}
export declare function MediaObject(props: MediaObjectProps): JSX.Element;

export interface ListContainerProps {
  /** card on a plain page, flush inside a card, separated for standalone objects. Default 'card'. */
  type?: 'card' | 'flush' | 'separated';
  /** Names the list for screen readers. */
  label?: string;
  className?: string;
  /** Each child becomes one list item. */
  children?: ReactNode;
}
export declare function ListContainer(props: ListContainerProps): JSX.Element;

export interface PageHeadingProps {
  title: ReactNode;
  /** page (h1), section (h2) or card (h3). Default 'page'. */
  level?: 'page' | 'section' | 'card';
  /** Override the heading level so none are skipped. */
  headingLevel?: HeadingLevel;
  description?: ReactNode;
  /** Breadcrumbs slot, above the title. */
  breadcrumbs?: ReactNode;
  /** Meta slot: dates, owners, Badges. */
  meta?: ReactNode;
  /** Actions slot: one primary Button at most. Wraps below the title on narrow screens. */
  actions?: ReactNode;
  /** Tabs slot, under the heading. */
  tabs?: ReactNode;
  className?: string;
}
export declare function PageHeading(props: PageHeadingProps): JSX.Element;

export interface AppShellProps {
  /** Default 'sidebar' when a sidebar is passed, else 'stacked'. multi-column adds an aside. */
  layout?: 'stacked' | 'sidebar' | 'multi-column';
  /** Header slot (brand, search, account). */
  header?: ReactNode;
  /** Navigation slot, usually a Sidebar or VerticalNav. Below 768px it opens from a header menu button. */
  sidebar?: ReactNode;
  /** Name of the menu button that opens the sidebar on narrow screens. Default 'Navigation'. */
  sidebarLabel?: string;
  /** Secondary column, multi-column layout only. */
  aside?: ReactNode;
  asideLabel?: string;
  footer?: ReactNode;
  /** Default 'Skip to main content'. */
  skipLinkLabel?: string;
  className?: string;
  /** Main content. */
  children?: ReactNode;
}
export declare function AppShell(props: AppShellProps): JSX.Element;

// ---- Actions

export interface DropdownMenuItem {
  label: ReactNode;
  value?: string;
  /** Leading icon. Ignored when checked is set. */
  icon?: IconSlot;
  /** Shown, not announced: the shortcut must also work on its own. */
  shortcut?: string;
  /** Makes the item a menuitemcheckbox. */
  checked?: boolean;
  disabled?: boolean;
  /** Red text. Put destructive items last, after a gap. */
  destructive?: boolean;
  onSelect?: (item: DropdownMenuItem) => void;
}
export interface DropdownMenuProps {
  /** Trigger text. Leave out for an icon-only trigger and set aria-label. */
  label?: ReactNode;
  'aria-label'?: string;
  items: DropdownMenuItem[];
  /** Trigger style. Default 'secondary'. */
  variant?: 'primary' | 'secondary';
  /** Leading icon on the trigger. */
  leading?: ReactNode;
  /** Trailing trigger icon name. Default 'chevron-down'. */
  icon?: string;
  /** Align the menu to the trigger's end edge. */
  align?: 'start' | 'end';
  onSelect?: (value: string | undefined, item: DropdownMenuItem) => void;
  className?: string;
}
export declare function DropdownMenu(props: DropdownMenuProps): JSX.Element;

// ---- Forms

export interface RadioOption { value: string; label: ReactNode; description?: ReactNode; disabled?: boolean; }
export interface RadioGroupProps {
  /** The legend. Always visible. */
  label: ReactNode;
  options: RadioOption[];
  value?: string | null;
  defaultValue?: string | null;
  name?: string;
  helper?: string;
  /** Replaces helper; marks the group invalid. */
  error?: string;
  /** Word put before error messages, for translation. Default "Error:"; "" leaves it out. */
  errorPrefix?: string;
  required?: boolean;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  onChange?: (value: string, option: RadioOption) => void;
  className?: string;
}
export declare function RadioGroup(props: RadioGroupProps): JSX.Element;

export interface TextareaProps {
  label: string;
  helper?: string;
  error?: string;
  /** Word put before error messages, for translation. Default "Error:"; "" leaves it out. */
  errorPrefix?: string;
  optional?: boolean;
  required?: boolean;
  /** States the limit before typing, shows "n / max", announces at 20 and 10 left and when over. Over the limit becomes an error. */
  maxLength?: number;
  rows?: number;
  name?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  state?: 'hover' | 'focus';
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
}
export declare function Textarea(props: TextareaProps): JSX.Element;

export interface ActionPanelProps {
  /** Names the action: "Delete project", not "Danger zone". */
  title: ReactNode;
  description?: ReactNode;
  /** The one Button. */
  action: ReactNode;
  tone?: 'default' | 'destructive';
  /** What to change before the action is available. Point the Button's disabledReasonId at blockedReasonId. */
  blockedReason?: ReactNode;
  blockedReasonId?: string;
  /** Announced politely; focus stays on the action. */
  success?: ReactNode;
  /** Default 3. */
  headingLevel?: HeadingLevel;
  className?: string;
}
export declare function ActionPanel(props: ActionPanelProps): JSX.Element;

export interface FormError { fieldId: string; message: string; }
export interface FormSectionProps {
  title: ReactNode;
  description?: ReactNode;
  /** Renders a <form noValidate>. Without it the section is a plain <section>. */
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
  /** After a failed submit: a summary that links to each field takes focus. */
  errors?: FormError[];
  /** Increment on each submit so the summary takes focus again. */
  submitCount?: number;
  /** Announced politely in the footer. */
  status?: 'idle' | 'saving' | 'saved';
  savingText?: string;
  savedText?: string;
  /** Footer slot: the submit Button. */
  actions?: ReactNode;
  /** Default 2. */
  headingLevel?: HeadingLevel;
  className?: string;
  children?: ReactNode;
}
export declare function FormSection(props: FormSectionProps): JSX.Element;

// ---- Data display

export interface AvatarProps {
  /** Used for the alt text and the initials. */
  name?: string;
  src?: string;
  size?: 24 | 32 | 48;
  /** The name is printed beside the avatar, so the image is decorative. */
  nameShown?: boolean;
  /** A dot plus words for screen readers. */
  status?: 'online' | 'away' | 'busy' | 'offline';
  loading?: boolean;
  /** Name when there is no name. Default 'Unknown person'. */
  fallbackLabel?: string;
  className?: string;
}
export declare function Avatar(props: AvatarProps): JSX.Element;

export interface AvatarGroupProps {
  people: Array<{ id?: string | number; name: string; src?: string }>;
  /** Shown before "+n". Default 3. */
  max?: number;
  size?: 24 | 32 | 48;
  /** Default "<n> people". */
  label?: string;
  className?: string;
}
export declare function AvatarGroup(props: AvatarGroupProps): JSX.Element;

export interface ListItemProps {
  title: ReactNode;
  /** Makes the title a real link. */
  href?: string;
  meta?: ReactNode;
  /** Shows an Avatar for this name. */
  avatar?: string;
  /** Leading slot; replaces avatar. */
  leading?: ReactNode;
  /** Trailing actions. Always visible and in the Tab order, never hover-only. */
  trailing?: ReactNode;
  selected?: boolean;
  className?: string;
}
export declare function ListItem(props: ListItemProps): JSX.Element;

export interface DataListProps {
  title?: ReactNode;
  /** Names the list when there's no title. */
  label?: string;
  /** Header actions slot. */
  actions?: ReactNode;
  loading?: boolean;
  loadingRows?: number;
  /** What failed. Shows a retry when onRetry is set. */
  error?: ReactNode;
  /** Some rows failed: a warning above the rows that loaded. */
  partial?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  /** Empty state for first use or no results: what goes here and one way to add it. */
  empty?: ReactNode;
  headingLevel?: HeadingLevel;
  className?: string;
  /** ListItems. */
  children?: ReactNode;
}
export declare function DataList(props: DataListProps): JSX.Element;

export interface DescriptionItem { term: ReactNode; detail?: ReactNode; key?: string; onEdit?: () => void; }
export interface DescriptionListProps {
  items: DescriptionItem[];
  /** two-column stacks under 480px. */
  layout?: 'two-column' | 'stacked';
  /** Shown for an empty detail. Default 'Not set'. */
  emptyText?: string;
  loading?: boolean;
  loadingRows?: number;
  className?: string;
}
export declare function DescriptionList(props: DescriptionListProps): JSX.Element;

export interface FeedItem {
  id: string | number;
  type?: 'comment' | 'event' | 'system';
  /** Person who did it. Not shown for system items. */
  actor?: string;
  avatar?: string;
  /** System icon name. Default 'info'. */
  icon?: string;
  text: ReactNode;
  /** Comment body. */
  body?: ReactNode;
  /** Shown time ("2h ago") and its machine-readable value. */
  time?: string;
  datetime?: string;
  /** Grouped events: "(3)". */
  count?: number;
  unread?: boolean;
}
export interface FeedProps {
  items: FeedItem[];
  /** Default 'Activity'. */
  label?: string;
  className?: string;
}
export declare function Feed(props: FeedProps): JSX.Element;

export interface GridItem {
  id: string | number;
  title: ReactNode;
  meta?: ReactNode;
  /** The title link stretches over the whole card. */
  href?: string;
  image?: string;
  /** Empty by default: the title already names the card. */
  imageAlt?: string;
  /** Placeholder icon when there's no image. */
  icon?: string;
}
export interface GridListProps {
  items: GridItem[];
  label: string;
  /** Selection adds a "Select <title>" checkbox per card. */
  selected?: Array<string | number>;
  onSelectionChange?: (ids: Array<string | number>) => void;
  /** Default 220. One column at 320px. */
  minColumnWidth?: number;
  loading?: boolean;
  loadingCount?: number;
  empty?: ReactNode;
  className?: string;
}
export declare function GridList(props: GridListProps): JSX.Element;

export interface StatProps {
  label: ReactNode;
  /** Empty shows "—" plus noDataText. */
  value?: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  /** "12%". Read as "Up 12%". */
  change?: string;
  /** "vs last month". */
  period?: string;
  /** Colors the trend; never the only signal. Default: up good, down bad. */
  sentiment?: 'good' | 'bad' | 'neutral';
  noDataText?: string;
  /** Extra sentence for screen readers only. */
  summary?: string;
  loading?: boolean;
  className?: string;
}
export declare function Stat(props: StatProps): JSX.Element;
export declare function StatGroup(props: { label: string; className?: string; children?: ReactNode }): JSX.Element;

export interface DateRange { start: Date | null; end: Date | null; }
interface CalendarBase {
  min?: Date;
  max?: Date;
  isDateDisabled?: (d: Date) => boolean;
  /** 0 Sunday (default) … 6. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  locale?: string;
  /** Defaults to now. */
  today?: Date;
  /** The typed YYYY-MM-DD field beside the grid. Default true. */
  showInput?: boolean;
  /** Label of the typed field in single mode. Default 'Date'. */
  inputLabel?: string;
  className?: string;
}
export interface CalendarSingleProps extends CalendarBase {
  mode?: 'single';
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (value: Date) => void;
}
export interface CalendarRangeProps extends CalendarBase {
  mode: 'range';
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (value: DateRange) => void;
}
export declare function Calendar(props: CalendarSingleProps | CalendarRangeProps): JSX.Element;

// ---- Feedback

export interface ProgressBarProps {
  label: ReactNode;
  value?: number;
  /** Default 100. */
  max?: number;
  /** No known end: drops the value and sets aria-busy. */
  indeterminate?: boolean;
  /** complete and error are announced. */
  status?: 'active' | 'paused' | 'error' | 'complete';
  /** What failed and what to do. Shown under the bar when status is error. */
  error?: string;
  helper?: ReactNode;
  valueText?: string;
  completeText?: string;
  className?: string;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;

export interface Step { label: ReactNode; status?: 'complete' | 'current' | 'upcoming' | 'error'; description?: ReactNode; href?: string; }
export interface StepsProps {
  items: Step[];
  /** Default 'Progress'. */
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}
export declare function Steps(props: StepsProps): JSX.Element;

export interface NotificationProps {
  type?: 'success' | 'undo' | 'error' | 'progress';
  title: ReactNode;
  /** 0–100, progress type only. */
  progress?: number;
  action?: { label: string; onClick: () => void };
  /** Milliseconds. Default 6000, or 0 (stays) with an action, error or progress. Paused on hover and focus. */
  duration?: number;
  onDismiss?: (reason: 'timeout' | 'close') => void;
  dismissLabel?: string;
  className?: string;
  children?: ReactNode;
}
export declare function Notification(props: NotificationProps): JSX.Element;
export declare function NotificationStack(props: { label?: string; className?: string; children?: ReactNode }): JSX.Element;

// ---- Overlays

export type CloseReason = 'escape' | 'close' | 'backdrop' | 'discard' | 'run';
export interface DrawerProps {
  open: boolean;
  onClose?: (reason: CloseReason) => void;
  title: ReactNode;
  description?: ReactNode;
  side?: 'right' | 'left';
  /** Default true. false leaves the page usable and doesn't trap focus. */
  modal?: boolean;
  /** Closing asks to discard first, inside the drawer. */
  dirty?: boolean;
  discardText?: string;
  discardLabel?: string;
  keepLabel?: string;
  closeLabel?: string;
  /** Default true. */
  closeOnBackdrop?: boolean;
  loading?: boolean;
  /** Footer slot: Save and Cancel. */
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}
export declare function Drawer(props: DrawerProps): JSX.Element;

export interface Command {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  icon?: IconSlot;
  shortcut?: string;
  /** Extra words that match the search. */
  keywords?: string;
  onRun?: (cmd: Command) => void;
}
export interface CommandPaletteProps {
  open: boolean;
  onClose?: (reason: CloseReason) => void;
  commands: Command[];
  /** Ids shown before the user types. */
  recent?: string[];
  recentLabel?: string;
  onRun?: (id: string, cmd: Command) => void;
  onQueryChange?: (q: string) => void;
  loading?: boolean;
  placeholder?: string;
  emptyText?: string;
  label?: string;
}
export declare function CommandPalette(props: CommandPaletteProps): JSX.Element;

// ---- Navigation

export interface Crumb { label: ReactNode; href?: string; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void; }
export interface BreadcrumbsProps {
  /** The last item is the current page. */
  items: Crumb[];
  /** Over this, the middle collapses behind a named button. Default 4. */
  maxItems?: number;
  label?: string;
  className?: string;
}
export declare function Breadcrumbs(props: BreadcrumbsProps): JSX.Element;

export interface PaginationProps {
  /** 1-based. */
  page: number;
  pageCount: number;
  /** Pages either side of the current one. Default 1. */
  siblingCount?: number;
  /** Renders links. */
  getHref?: (page: number) => string;
  onChange?: (page: number) => void;
  /** "Showing 41–50 of 118". */
  summary?: ReactNode;
  label?: string;
  className?: string;
}
export declare function Pagination(props: PaginationProps): JSX.Element;

export interface NavLink { label: ReactNode; href: string; current?: boolean; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void; }
export interface NavbarProps {
  brand?: ReactNode;
  links: NavLink[];
  actions?: ReactNode;
  /** Own width below which links move into a menu. Default 768. */
  breakpoint?: number;
  menuLabel?: string;
  label?: string;
  sticky?: boolean;
  className?: string;
}
export declare function Navbar(props: NavbarProps): JSX.Element;

export interface VerticalNavItem {
  label: ReactNode;
  /** Renders a link; without it, a button. */
  href?: string;
  icon?: IconSlot;
  count?: number;
  current?: boolean;
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}
export interface VerticalNavSection {
  heading?: ReactNode;
  collapsible?: boolean;
  /** Default true. */
  defaultExpanded?: boolean;
  items: VerticalNavItem[];
}
export interface VerticalNavProps {
  sections: VerticalNavSection[];
  label?: string;
  /** Icon-only. Defaults to the surrounding Sidebar's state. */
  collapsed?: boolean;
  className?: string;
}
export declare function VerticalNav(props: VerticalNavProps): JSX.Element;

export interface SidebarProps {
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** The collapse button reads "Collapse <name>". Default 'sidebar'. */
  collapseName?: string;
  label?: string;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}
export declare function Sidebar(props: SidebarProps): JSX.Element;
