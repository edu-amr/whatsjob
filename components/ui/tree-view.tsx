"use client";

import { FileIcon, FolderIcon, FolderOpenIcon } from "@solar-icons/react/bold-duotone";
import { AltArrowRightIcon } from "@solar-icons/react/linear";
import {
  Children,
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  use,
  useId,
  useState,
} from "react";

import { cn } from "@/lib/cn";

import { Collapsible, CollapsibleContent } from "./collapsible";

type TreeContextValue = {
  selected?: string;
  expanded: string[];
  tabStop?: string;
  setTabStop: (value: string) => void;
  select: (value: string) => void;
  toggle: (value: string) => void;
};

const TreeContext = createContext<TreeContextValue | null>(null);
const LevelContext = createContext(1);

function visibleItems(tree: HTMLElement) {
  return Array.from(tree.querySelectorAll<HTMLElement>('[role="treeitem"]')).filter(
    (item) => !item.ariaDisabled && !item.closest('[data-state="closed"]'),
  );
}

type TreeViewProps = Omit<ComponentProps<"ul">, "onSelect"> & {
  "aria-label": string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
};

export function TreeView({
  className,
  value,
  defaultValue,
  onValueChange,
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  ...props
}: TreeViewProps) {
  const [selectedState, setSelectedState] = useState(defaultValue);
  const [expandedState, setExpandedState] = useState(defaultExpanded);
  const [tabStop, setTabStop] = useState<string>();
  const selected = value ?? selectedState;
  const expanded = expandedProp ?? expandedState;

  function select(next: string) {
    setSelectedState(next);
    onValueChange?.(next);
  }

  function toggle(item: string) {
    const next = expanded.includes(item)
      ? expanded.filter((current) => current !== item)
      : [...expanded, item];
    setExpandedState(next);
    onExpandedChange?.(next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const item = event.target as HTMLElement;
    if (item.role !== "treeitem" || event.altKey || event.ctrlKey || event.metaKey) return;

    const items = visibleItems(event.currentTarget);
    const index = items.indexOf(item);
    const key = item.dataset.value ?? "";
    const isBranch = item.hasAttribute("aria-expanded");
    const isExpanded = item.ariaExpanded === "true";

    switch (event.key) {
      case "ArrowDown":
        items[index + 1]?.focus();
        break;
      case "ArrowUp":
        items[index - 1]?.focus();
        break;
      case "Home":
        items[0]?.focus();
        break;
      case "End":
        items.at(-1)?.focus();
        break;
      case "ArrowRight":
        if (isBranch && !isExpanded) toggle(key);
        else if (isBranch) items[index + 1]?.focus();
        break;
      case "ArrowLeft":
        if (isExpanded) toggle(key);
        else item.parentElement?.closest<HTMLElement>('[role="treeitem"]')?.focus();
        break;
      case "Enter":
      case " ":
        select(key);
        if (isBranch) toggle(key);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <TreeContext value={{ selected, expanded, tabStop, setTabStop, select, toggle }}>
      <ul
        data-slot="tree-view"
        role="tree"
        tabIndex={tabStop === undefined ? 0 : -1}
        onKeyDown={handleKeyDown}
        onFocus={(event) => {
          if (event.target !== event.currentTarget) return;
          const items = visibleItems(event.currentTarget);
          (items.find((item) => item.dataset.value === selected) ?? items[0])?.focus();
        }}
        className={cn("flex w-full min-w-0 flex-col rounded-xl focus-ring", className)}
        {...props}
      />
    </TreeContext>
  );
}

type TreeViewItemProps = {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
};

export function TreeViewItem({
  value,
  label,
  icon,
  disabled = false,
  className,
  children,
}: TreeViewItemProps) {
  const tree = use(TreeContext);
  if (!tree) throw new Error("TreeViewItem precisa estar dentro de TreeView");

  const level = use(LevelContext);
  const labelId = useId();
  const isBranch = Children.count(children) > 0;
  const isExpanded = isBranch && tree.expanded.includes(value);
  const DefaultIcon = isBranch ? (isExpanded ? FolderOpenIcon : FolderIcon) : FileIcon;

  return (
    <li
      data-slot="tree-view-item"
      data-value={value}
      role="treeitem"
      aria-labelledby={labelId}
      aria-level={level}
      aria-expanded={isBranch ? isExpanded : undefined}
      aria-selected={tree.selected === value}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? undefined : tree.tabStop === value ? 0 : -1}
      onFocus={(event) => {
        if (event.target === event.currentTarget) tree.setTabStop(value);
      }}
      className="min-w-0 outline-none [&:focus-visible>[data-slot=tree-view-row]]:outline-2 [&:focus-visible>[data-slot=tree-view-row]]:-outline-offset-2 [&:focus-visible>[data-slot=tree-view-row]]:outline-accent-strong"
    >
      <div
        data-slot="tree-view-row"
        onClick={(event) => {
          if (disabled) return;
          event.currentTarget.parentElement?.focus();
          tree.select(value);
          if (isBranch) tree.toggle(value);
        }}
        style={{ paddingLeft: `${(level - 1) * 1.25 + 0.5}rem` }}
        className={cn(
          "flex min-h-10 cursor-pointer items-center gap-2 rounded-xl pr-3 text-sm transition-colors select-none",
          !disabled && "hover:bg-mint-faint",
          tree.selected === value && "bg-accent-soft font-medium hover:bg-accent-soft",
          disabled && "cursor-default opacity-50",
          className,
        )}
      >
        <AltArrowRightIcon
          size={16}
          aria-hidden
          className={cn(
            "shrink-0 text-ink-muted transition-transform duration-300",
            isExpanded && "rotate-90",
            !isBranch && "invisible",
          )}
        />
        <span aria-hidden className="flex shrink-0 text-forest">
          {icon ?? <DefaultIcon size={18} />}
        </span>
        <span id={labelId} className="min-w-0 flex-1 truncate">
          {label}
        </span>
      </div>
      {isBranch && (
        <Collapsible open={isExpanded}>
          <CollapsibleContent>
            <ul role="group">
              <LevelContext value={level + 1}>{children}</LevelContext>
            </ul>
          </CollapsibleContent>
        </Collapsible>
      )}
    </li>
  );
}
