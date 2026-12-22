"use client";

import { CloseCircleIcon, FileIcon, UploadMinimalisticIcon } from "@solar-icons/react/linear";
import { type ComponentProps, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type FileUploadProps = Omit<ComponentProps<"button">, "value" | "defaultValue" | "name"> & {
  value?: File[];
  onValueChange?: (files: File[]) => void;
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  hint?: string;
  name?: string;
};

function formatSize(bytes: number) {
  const unit = bytes >= 1024 * 1024 ? "megabyte" : "kilobyte";
  const size = bytes / (unit === "megabyte" ? 1024 * 1024 : 1024);
  return new Intl.NumberFormat("pt-BR", {
    style: "unit",
    unit,
    maximumFractionDigits: 1,
  }).format(size);
}

function isAccepted(file: File, accept?: string) {
  if (!accept) return true;
  const fileName = file.name.toLowerCase();

  return accept.split(",").some((entry) => {
    const rule = entry.trim().toLowerCase();
    if (rule.startsWith(".")) return fileName.endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
}

function fileKey(file: File) {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

export function FileUpload({
  value,
  onValueChange,
  accept,
  maxSize = Infinity,
  multiple = false,
  hint,
  name,
  disabled,
  className,
  ...props
}: FileUploadProps) {
  const [internal, setInternal] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const files = value ?? internal;

  // Mantém o input nativo igual à lista, para o envio do formulário.
  useEffect(() => {
    if (!inputRef.current) return;
    const transfer = new DataTransfer();
    files.forEach((file) => transfer.items.add(file));
    inputRef.current.files = transfer.files;
  }, [files]);

  function update(next: File[]) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  function add(incoming: File[]) {
    const rejected: string[] = [];
    const valid = incoming.filter((file) => {
      if (!isAccepted(file, accept)) rejected.push(`${file.name}: tipo de arquivo não aceito.`);
      else if (file.size > maxSize)
        rejected.push(`${file.name}: maior que ${formatSize(maxSize)}.`);
      else return true;
      return false;
    });
    setErrors(rejected);
    if (!valid.length) {
      // O seletor nativo troca os arquivos do input mesmo quando são recusados.
      update([...files]);
      return;
    }

    const known = new Set(files.map(fileKey));
    update(
      multiple ? [...files, ...valid.filter((file) => !known.has(fileKey(file)))] : [valid[0]],
    );
  }

  return (
    <div data-slot="file-upload" className={cn("flex w-full flex-col gap-3", className)}>
      <button
        type="button"
        data-slot="file-upload-dropzone"
        data-dragging={dragging ? "" : undefined}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          add(Array.from(event.dataTransfer.files));
        }}
        className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl border-[1.5px] border-dashed border-line-strong bg-white px-5 py-8 text-center focus-ring transition-colors hover:bg-accent-faint disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger data-dragging:border-accent-strong data-dragging:bg-accent-soft"
        {...props}
      >
        <UploadMinimalisticIcon size={28} aria-hidden className="text-forest" />
        <span className="font-medium">
          {multiple
            ? "Arraste arquivos ou clique para escolher"
            : "Arraste um arquivo ou clique para escolher"}
        </span>
        {hint && <span className="text-sm text-ink-muted">{hint}</span>}
      </button>
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        aria-hidden
        onChange={(event) => add(Array.from(event.target.files ?? []))}
        className="hidden"
      />
      {errors.length > 0 && (
        <ul role="alert" className="text-sm text-danger">
          {errors.map((error, index) => (
            <li key={index}>{error}</li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <ul aria-label="Arquivos escolhidos" className="flex flex-col gap-2">
          {files.map((file) => (
            <li
              key={fileKey(file)}
              data-slot="file-upload-item"
              className="flex items-center gap-3 rounded-2xl border-[1.5px] border-line-soft py-2 pr-2 pl-4"
            >
              <FileIcon size={20} aria-hidden className="shrink-0 text-ink-muted" />
              <span className="min-w-0 flex-1 truncate text-sm">{file.name}</span>
              <span className="shrink-0 text-xs text-ink-muted">{formatSize(file.size)}</span>
              <button
                type="button"
                aria-label={`Remover ${file.name}`}
                disabled={disabled}
                onClick={() => update(files.filter((item) => item !== file))}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl focus-ring transition-colors hover:bg-mint-faint disabled:pointer-events-none disabled:opacity-50"
              >
                <CloseCircleIcon size={18} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
