export const POPOVER_SURFACE =
  "z-50 rounded-2xl bg-white text-ink shadow-popover ring-1 ring-line-soft outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in";

export const MENU_SURFACE =
  "z-50 min-w-48 overflow-x-hidden overflow-y-auto rounded-2xl bg-white py-2 text-sm text-ink shadow-menu outline-none data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in";

export const MENU_ITEM =
  "relative flex cursor-pointer items-center gap-2 px-4 py-2.5 outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent-soft";

export const MENU_LABEL = "px-4 py-2 text-xs font-semibold tracking-wide text-ink-muted uppercase";

export const MENU_SEPARATOR = "my-2 h-px bg-line-soft";

export const OVERLAY =
  "fixed inset-0 z-40 bg-black/50 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in";

export const FIELD =
  "w-full rounded-2xl border-[1.5px] border-line bg-white text-base text-ink transition-colors duration-100 outline-none placeholder:text-ink-muted enabled:hover:border-line-strong enabled:hover:bg-accent-faint enabled:focus:border-accent-strong enabled:focus:bg-white disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger";

export const CHECK_CONTROL =
  "flex size-5 shrink-0 cursor-pointer items-center justify-center border-[1.5px] border-line-strong bg-white transition-colors focus-ring enabled:hover:border-forest enabled:hover:bg-mint-faint disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger";
