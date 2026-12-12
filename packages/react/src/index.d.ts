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
