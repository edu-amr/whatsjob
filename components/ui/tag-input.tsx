"use client";

import { CloseCircleIcon } from "@solar-icons/react/linear";
import { type ComponentProps, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type TagInputProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "name"
> & {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  maxTags?: number;
  name?: string;
};

export function TagInput({
  value,
  defaultValue = [],
  onValueChange,
  maxTags = Infinity,
  name,
  placeholder,
  disabled,
  className,
  onKeyDown,
  onBlur,
  ...props
}: TagInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [text, setText] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const tags = value ?? internal;

  function update(next: string[], message: string) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    setAnnouncement(message);
  }

  function add(raw: string) {
    const next = [...tags];
    const seen = new Set(tags.map((tag) => tag.toLocaleLowerCase("pt-BR")));

    for (const part of raw.split(/[,\n]/)) {
      const tag = part.trim();
      const key = tag.toLocaleLowerCase("pt-BR");
      if (!tag || seen.has(key) || next.length >= maxTags) continue;
      seen.add(key);
      next.push(tag);
    }

    setText("");
    const added = next.slice(tags.length);
    if (added.length) update(next, `Adicionado: ${added.join(", ")}`);
    else if (raw.trim()) setAnnouncement("Item repetido ou limite atingido.");
  }

  function remove(tag: string) {
    update(
      tags.filter((item) => item !== tag),
      `Removido: ${tag}`,
    );
  }

  return (
    <div
      data-slot="tag-input"
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-12 w-full cursor-text flex-wrap items-center gap-2 rounded-2xl border-[1.5px] border-line bg-white px-3 py-2 text-base text-ink transition-colors duration-100 focus-within:border-accent-strong hover:border-line-strong has-aria-invalid:border-danger has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50",
        className,
      )}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          data-slot="tag-input-tag"
          className="flex max-w-full items-center gap-1 rounded-full bg-mint py-1 pr-1 pl-3 text-sm text-forest-dark"
        >
          <span className="truncate">{tag}</span>
          <button
            type="button"
            aria-label={`Remover ${tag}`}
            disabled={disabled}
            onClick={() => {
              remove(tag);
              inputRef.current?.focus();
            }}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full focus-ring hover:bg-mint-faint disabled:pointer-events-none"
          >
            <CloseCircleIcon size={16} aria-hidden />
          </button>
          {name && <input type="hidden" name={name} value={tag} disabled={disabled} />}
        </span>
      ))}
      <input
        ref={inputRef}
        value={text}
        disabled={disabled}
        placeholder={tags.length ? undefined : placeholder}
        onChange={(event) => {
          const next = event.target.value;
          if (next.includes(",")) add(next);
          else setText(next);
        }}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData("text");
          if (!/[,\n]/.test(pasted)) return;
          event.preventDefault();
          add(`${text}${pasted}`);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Enter" && text.trim()) {
            event.preventDefault();
            add(text);
          } else if (event.key === "Backspace" && !text && tags.length) {
            remove(tags[tags.length - 1]);
          }
        }}
        onBlur={(event) => {
          onBlur?.(event);
          if (text.trim()) add(text);
        }}
        className="h-7 min-w-24 flex-1 bg-transparent px-2 outline-none placeholder:text-ink-muted disabled:cursor-not-allowed"
        {...props}
      />
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
