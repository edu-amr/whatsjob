"use client";

import { type ComponentProps, useState } from "react";

import { cn } from "@/lib/cn";

type InputOtpProps = Omit<
  ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type" | "maxLength"
> & {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
};

export function InputOtp({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  className,
  disabled,
  ...props
}: InputOtpProps) {
  const [internal, setInternal] = useState(defaultValue);
  const clean = (text: string) => text.replace(/\D/g, "").slice(0, length);
  const code = clean(value ?? internal);
  const activeIndex = Math.min(code.length, length - 1);

  function commit(text: string) {
    const next = clean(text);
    if (next === code) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    if (next.length === length) onComplete?.(next);
  }

  function moveCaretToEnd(input: HTMLInputElement) {
    const end = input.value.length;
    if (input.selectionStart === input.selectionEnd) input.setSelectionRange(end, end);
  }

  return (
    <div
      data-slot="input-otp"
      className={cn("relative flex w-fit max-w-full", disabled && "opacity-50", className)}
    >
      <input
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        disabled={disabled}
        value={code}
        onChange={(event) => commit(event.target.value)}
        onPaste={(event) => {
          event.preventDefault();
          commit(event.clipboardData.getData("text"));
        }}
        onSelect={(event) => moveCaretToEnd(event.currentTarget)}
        className="peer absolute inset-0 z-10 size-full cursor-text text-base opacity-0 disabled:cursor-not-allowed"
        {...props}
      />
      {Array.from({ length }, (_, index) => (
        <span
          key={index}
          aria-hidden
          data-slot="input-otp-slot"
          data-active={index === activeIndex ? "" : undefined}
          className="mr-2 flex h-14 w-12 min-w-0 shrink items-center justify-center rounded-2xl border-[1.5px] border-line bg-white text-xl text-ink tabular-nums transition-colors duration-100 peer-enabled:peer-hover:border-line-strong peer-aria-invalid:border-danger last:mr-0 peer-focus:data-active:border-accent-strong peer-focus:data-active:bg-accent-faint"
        >
          {code[index]}
        </span>
      ))}
    </div>
  );
}
