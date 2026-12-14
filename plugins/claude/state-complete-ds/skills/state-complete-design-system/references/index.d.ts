import type { ReactNode, MouseEvent, ChangeEvent } from 'react';

/** Showcase-only: forces a visual state for documentation. Real hover/focus/press come from the browser. */
type ForcedState = 'hover' | 'pressed' | 'focus';

export interface ButtonProps {
  /** primary: the one main action in a view. secondary: everything else. danger: destructive actions only. */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Sets aria-disabled, not the disabled attribute: the button stays focusable and announced. Explain why nearby and point aria-describedby at it with disabledReasonId. */
  disabled?: boolean;
  /** Shows a spinner, keeps the label and width, blocks repeat clicks, sets aria-busy. */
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
  optional?: boolean;
  disabled?: boolean;
  /** Shown and announced when nothing matches. Default "No matches". */
  emptyText?: string;
  onChange?: (value: string | null, option: ComboboxOption | null) => void;
}
/** WAI-ARIA 1.2 combobox: type to filter, arrows move, Enter chooses, Esc closes then clears. Typed text that isn't chosen is reverted on blur. */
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
  /** Default true. */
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
