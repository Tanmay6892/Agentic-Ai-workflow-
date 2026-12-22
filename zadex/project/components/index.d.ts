export interface ButtonProps {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
  size?: 'default' | 'xs' | 'sm' | 'lg' | 'icon-xs' | 'icon-sm' | 'icon' | 'icon-lg';
  label?: string;
  disabled?: boolean;
  loading?: boolean;
}
export interface AutocompleteProps {
}
export interface ComboboxProps {
}
export interface NativeSelectProps {
  disabled?: boolean;
}
export interface InputGroupProps {
}
export interface InputOtpProps {
}
export interface LabelProps {
}
export interface SliderProps {
  disabled?: boolean;
}
export interface ToggleProps {
}
export interface ToggleGroupProps {
}
export interface ButtonGroupProps {
}
export interface CalendarProps {
}
export interface DatePickerProps {
  disabled?: boolean;
}
export interface QuestionnaireProps {
}
export interface InputProps {
  disabled?: boolean;
  invalid?: boolean;
}
export interface TextareaProps {
  disabled?: boolean;
  invalid?: boolean;
}
export interface SelectProps {
  disabled?: boolean;
  invalid?: boolean;
}
export interface CheckboxProps {
  disabled?: boolean;
  invalid?: boolean;
}
export interface RadioGroupProps {
  disabled?: boolean;
}
export interface SwitchProps {
  disabled?: boolean;
}
export interface FieldProps {
}
export interface DropdownMenuProps {
  side?: 'bottom' | 'top' | 'right' | 'left';
  align?: 'start' | 'center' | 'end';
}
export interface AlertProps {
}
export interface ToastProps {
}
export interface DialogProps {
}
export interface PopoverProps {
}
export interface TooltipProps {
}
export interface ProgressProps {
  value?: '60' | '0' | '25' | '90' | '100';
}
export interface SkeletonProps {
}
export interface AlertDialogProps {
}
export interface SheetProps {
}
export interface DrawerProps {
}
export interface HoverCardProps {
}
export interface SpinnerProps {
}
export interface TabsProps {
  variant?: 'default' | 'line';
}
export interface BreadcrumbProps {
}
export interface PaginationProps {
}
export interface SidebarNavProps {
  collapsed?: boolean;
}
export interface AppShellProps {
}
export interface CommandProps {
}
export interface ContextMenuProps {
}
export interface MenubarProps {
}
export interface NavigationMenuProps {
}
export interface TableProps {
}
export interface CardProps {
  size?: 'default' | 'sm';
}
export interface BadgeProps {
}
export interface AvatarProps {
}
export interface AccordionProps {
}
export interface DescriptionListProps {
  layout?: 'horizontal' | 'stacked';
}
export interface TimelineProps {
}
export interface EmptyStateProps {
}
export interface FilterBarProps {
}
export interface PageHeaderProps {
}
export interface AspectRatioProps {
  ratio?: '1.7778' | '1' | '1.3333';
}
export interface CarouselProps {
}
export interface ChartProps {
  type?: 'bar' | 'line';
}
export interface CodeBlockProps {
}
export interface CollapsibleProps {
}
export interface DataTableProps {
}
export interface ItemProps {
}
export interface KbdProps {
}
export interface ResizableProps {
}
export interface ScrollAreaProps {
}
export interface SeparatorProps {
}
export interface AttachmentProps {
}
export interface BubbleProps {
}
export interface MarkerProps {
}
export interface MessageProps {
}
export interface MessageScrollerProps {
}
export interface TraceProps {
}
export type ZadexComponent = 'Button' | 'Autocomplete' | 'Combobox' | 'NativeSelect' | 'InputGroup' | 'InputOtp' | 'Label' | 'Slider' | 'Toggle' | 'ToggleGroup' | 'ButtonGroup' | 'Calendar' | 'DatePicker' | 'Questionnaire' | 'Input' | 'Textarea' | 'Select' | 'Checkbox' | 'RadioGroup' | 'Switch' | 'Field' | 'DropdownMenu' | 'Alert' | 'Toast' | 'Dialog' | 'Popover' | 'Tooltip' | 'Progress' | 'Skeleton' | 'AlertDialog' | 'Sheet' | 'Drawer' | 'HoverCard' | 'Spinner' | 'Tabs' | 'Breadcrumb' | 'Pagination' | 'SidebarNav' | 'AppShell' | 'Command' | 'ContextMenu' | 'Menubar' | 'NavigationMenu' | 'Table' | 'Card' | 'Badge' | 'Avatar' | 'Accordion' | 'DescriptionList' | 'Timeline' | 'EmptyState' | 'FilterBar' | 'PageHeader' | 'AspectRatio' | 'Carousel' | 'Chart' | 'CodeBlock' | 'Collapsible' | 'DataTable' | 'Item' | 'Kbd' | 'Resizable' | 'ScrollArea' | 'Separator' | 'Attachment' | 'Bubble' | 'Marker' | 'Message' | 'MessageScroller' | 'Trace';
export interface ZadexHandle { set(props: Record<string, unknown>): void; destroy(): void; }
declare global { interface Window { Zadex: { mount(el: Element, name: ZadexComponent, props?: Record<string, unknown>): Promise<ZadexHandle> } } }
