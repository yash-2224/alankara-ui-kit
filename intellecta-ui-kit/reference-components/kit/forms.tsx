"use client";

import React, { useRef, useState } from "react";
import { Calendar, Check, Eye, EyeOff, Star, Upload, X } from "lucide-react";
import { LiquidGlass } from "../ui/LiquidGlass";

/* 1. Text Inputs (standard, search clear, numeric, password toggle) */
export function TextInput({
  type = "text",
  value,
  onChange,
  placeholder,
  ariaLabel,
  onClear,
}: {
  type?: "text" | "email" | "url" | "search" | "number" | "password";
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  onClear?: () => void;
}) {
  const [reveal, setReveal] = useState(false);
  const resolvedType = type === "password" && reveal ? "text" : type;

  return (
    <div className="flex h-10 items-center gap-2 rounded-[10px] border border-black/[0.10] bg-white px-3.5 focus-within:ring-2 focus-within:ring-[#18181B]/25 dark:border-white/[0.12] dark:bg-[#13151A] dark:focus-within:ring-white/25">
      <input
        type={resolvedType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
      {type === "search" && value && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear"
          className="text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      )}
      {type === "password" && (
        <button
          type="button"
          onClick={() => setReveal((r) => !r)}
          aria-label={reveal ? "Hide password" : "Show password"}
          className="text-[#52525B] hover:text-[#18181B] dark:text-zinc-400 dark:hover:text-white"
        >
          {reveal ? (
            <EyeOff className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      )}
    </div>
  );
}

/* 2. Textarea & Auto-Resize Input */
export function AutoResizeTextarea({
  value,
  onChange,
  placeholder,
  maxLength,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <div className="rounded-[12px] border border-black/[0.10] bg-white p-3 focus-within:ring-2 focus-within:ring-[#18181B]/25 dark:border-white/[0.12] dark:bg-[#13151A]">
      <textarea
        rows={3}
        value={value}
        maxLength={maxLength}
        onChange={(e) => {
          e.target.style.height = "auto";
          e.target.style.height = `${e.target.scrollHeight}px`;
          onChange(e.target.value);
        }}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent text-[13.5px] leading-relaxed text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
      {maxLength && (
        <div className="mt-1 flex justify-end text-[11px] tabular-nums text-[#52525B] dark:text-zinc-400">
          {value.length}/{maxLength}
        </div>
      )}
    </div>
  );
}

/* 3. Rich Block Editor (Minimal toolbar) */
export function RichBlockEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const wrap = (prefix: string, suffix = prefix) => {
    onChange(`${value}${prefix}text${suffix}`);
  };

  return (
    <div className="overflow-hidden rounded-[16px] border border-black/[0.10] bg-white dark:border-white/[0.12] dark:bg-[#13151A]">
      <div className="flex items-center gap-1 border-b border-black/[0.06] bg-[#F6F7F9] px-3 py-2 dark:border-white/[0.08] dark:bg-[#1B1D22]">
        {[
          { label: "Bold", token: "**" },
          { label: "Italic", token: "_" },
          { label: "Code", token: "`" },
        ].map((btn) => (
          <LiquidGlass
            key={btn.label}
            surface="clear"
            onClick={() => wrap(btn.token)}
            className="h-7 rounded-full px-2.5 text-[11.5px] font-medium text-[#18181B] dark:text-zinc-100"
          >
            {btn.label}
          </LiquidGlass>
        ))}
      </div>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write notes"
        className="w-full resize-none bg-transparent p-3.5 text-[13.5px] leading-relaxed text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
    </div>
  );
}

/* 4. Select & Multi-Select Combobox (Liquid Glass Dropdown) */
export function ComboboxSelect({
  options,
  selected,
  onChange,
  placeholder = "Select option",
}: {
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const toggle = (val: string) => {
    onChange(
      selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val]
    );
  };

  return (
    <div className="relative">
      <LiquidGlass
        surface="clear"
        refract
        onClick={() => setOpen((o) => !o)}
        className="h-10 w-full justify-between rounded-[10px] px-3.5 text-[13px] font-medium text-[#18181B] dark:text-zinc-100"
      >
        <span className="truncate">
          {selected.length > 0 ? `${selected.length} selected` : placeholder}
        </span>
      </LiquidGlass>

      {open && (
        <div className="animate-starck-modal starck-glass-dropdown absolute left-0 right-0 top-12 z-40 rounded-2xl p-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter"
            className="mb-1.5 h-9 w-full rounded-lg border border-black/[0.08] bg-white/80 px-2.5 text-[12.5px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:border-white/10 dark:bg-black/20 dark:text-zinc-100 dark:placeholder:text-zinc-400"
          />
          <div className="max-h-44 overflow-y-auto">
            {filtered.map((opt) => {
              const active = selected.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggle(opt.value)}
                  className="flex h-9 w-full items-center justify-between rounded-xl px-2.5 text-[13px] text-[#18181B] hover:bg-black/[0.05] dark:text-zinc-100 dark:hover:bg-white/10"
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* 5. Checkboxes & Checkbox Groups */
export function CheckboxGroup({
  items,
  selected,
  onChange,
}: {
  items: { id: string; label: string; indeterminate?: boolean }[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const toggle = (id: string) => {
    onChange(
      selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]
    );
  };

  return (
    <div className="flex flex-col gap-2">
      {items.map((item) => {
        const checked = selected.includes(item.id);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => toggle(item.id)}
            className="flex h-9 items-center gap-3 text-left text-[13.5px] text-[#18181B] dark:text-zinc-100"
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                checked || item.indeterminate
                  ? "border-[#18181B] bg-[#C5E86C] text-[#18181B]"
                  : "border-black/20 bg-white dark:border-white/25 dark:bg-[#13151A]"
              }`}
            >
              {checked && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
              {!checked && item.indeterminate && (
                <span className="h-0.5 w-2.5 bg-[#18181B]" />
              )}
            </span>
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* 6. Radio Cards */
export function RadioCardGroup({
  options,
  value,
  onChange,
}: {
  options: { value: string; title: string; subtitle: string }[];
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex items-start justify-between gap-3 rounded-[16px] border p-4 text-left transition-all duration-180 ${
              active
                ? "border-[#18181B] bg-white shadow-sm dark:border-zinc-200 dark:bg-[#13151A]"
                : "border-black/[0.08] bg-[#F6F7F9] hover:bg-white dark:border-white/[0.08] dark:bg-[#1B1D22]"
            }`}
          >
            <div className="min-w-0">
              <p className="truncate text-[14px] font-medium text-[#18181B] dark:text-zinc-100">
                {opt.title}
              </p>
              <p className="mt-0.5 truncate text-[12px] text-[#52525B] dark:text-zinc-400">
                {opt.subtitle}
              </p>
            </div>
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                active
                  ? "border-[#18181B] bg-[#C5E86C] text-[#18181B]"
                  : "border-black/20 dark:border-white/25"
              }`}
            >
              {active && <Check className="h-3 w-3" strokeWidth={2} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* 7. Toggle Switch */
export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex h-10 items-center gap-3 focus-visible:outline-none"
    >
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
          checked ? "bg-[#232428] dark:bg-[#C5E86C]" : "bg-black/[0.14] dark:bg-white/20"
        }`}
      >
        <span
          className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#18181B] ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </span>
      {label && (
        <span className="truncate text-[13.5px] font-medium text-[#18181B] dark:text-zinc-100">
          {label}
        </span>
      )}
    </button>
  );
}

/* 8. Date & Time Picker */
export function DateTimePicker({
  date,
  time,
  onDateChange,
  onTimeChange,
}: {
  date: string;
  time: string;
  onDateChange: (val: string) => void;
  onTimeChange: (val: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="starck-glass-clear flex h-10 items-center gap-2 rounded-full px-3.5">
        <Calendar className="h-4 w-4 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
        <input
          type="date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="bg-transparent text-[13px] tabular-nums text-[#18181B] focus:outline-none dark:text-zinc-100"
        />
      </div>
      <div className="starck-glass-clear flex h-10 items-center rounded-full px-3.5">
        <input
          type="time"
          value={time}
          onChange={(e) => onTimeChange(e.target.value)}
          className="bg-transparent text-[13px] tabular-nums text-[#18181B] focus:outline-none dark:text-zinc-100"
        />
      </div>
    </div>
  );
}

/* 9. File Uploader / Dropzone */
export function FileDropzone({
  onFiles,
  accept,
}: {
  onFiles: (files: FileList) => void;
  accept?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      className="flex w-full flex-col items-center justify-center gap-2 rounded-[16px] border border-dashed border-black/15 bg-[#F6F7F9] px-5 py-6 text-center transition-colors hover:bg-white dark:border-white/15 dark:bg-[#1B1D22] dark:hover:bg-[#13151A]"
    >
      <Upload className="h-5 w-5 text-[#52525B] dark:text-zinc-400" strokeWidth={1.75} />
      <span className="text-[13px] font-medium text-[#18181B] dark:text-zinc-100">
        Upload file
      </span>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => e.target.files && onFiles(e.target.files)}
      />
    </button>
  );
}

/* 10. Slider & Range Input */
export function RangeSlider({
  min = 0,
  max = 100,
  value,
  onChange,
  label,
}: {
  min?: number;
  max?: number;
  value: number;
  onChange: (val: number) => void;
  label?: string;
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex justify-between text-[12px]">
          <span className="font-medium text-[#52525B] dark:text-zinc-400">{label}</span>
          <span className="font-medium tabular-nums text-[#18181B] dark:text-zinc-100">
            {value}
          </span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-black/10 accent-[#232428] dark:bg-white/15 dark:accent-[#C5E86C]"
      />
    </div>
  );
}

/* 11. OTP / PIN Input */
export function OtpPinInput({
  length = 6,
  value,
  onChange,
}: {
  length?: number;
  value: string;
  onChange: (next: string) => void;
}) {
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? "");
  return (
    <div className="flex items-center gap-2">
      {digits.map((digit, idx) => (
        <input
          key={idx}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          aria-label={`Digit ${idx + 1}`}
          onChange={(e) => {
            const char = e.target.value.replace(/\D/g, "").slice(-1);
            const next = digits.map((d, i) => (i === idx ? char : d)).join("");
            onChange(next);
          }}
          className="h-11 w-10 rounded-[10px] border border-black/[0.12] bg-white text-center font-mono text-[15px] font-medium tabular-nums text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#18181B]/30 dark:border-white/[0.14] dark:bg-[#13151A] dark:text-zinc-100"
        />
      ))}
    </div>
  );
}

/* 12. Tag / Chip Input */
export function TagInput({
  tags,
  onChange,
  placeholder = "Add tag",
}: {
  tags: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");
  const commit = () => {
    const clean = draft.trim();
    if (clean && !tags.includes(clean)) {
      onChange([...tags, clean]);
    }
    setDraft("");
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-[10px] border border-black/[0.10] bg-white p-2 dark:border-white/[0.12] dark:bg-[#13151A]">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#F2F3F6] px-2.5 text-[12px] font-medium text-[#18181B] dark:bg-white/10 dark:text-zinc-100"
        >
          <span>{tag}</span>
          <button
            type="button"
            onClick={() => onChange(tags.filter((t) => t !== tag))}
            aria-label={`Remove ${tag}`}
          >
            <X className="h-3 w-3" strokeWidth={1.75} />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            commit();
          }
        }}
        placeholder={placeholder}
        className="min-w-[80px] flex-1 bg-transparent px-1.5 text-[13px] text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
    </div>
  );
}

/* 13. Color Picker */
export function ColorPicker({
  value,
  onChange,
  swatches = ["#18181B", "#C5E86C", "#BDB9F6", "#D7DBE3", "#FFFFFF"],
}: {
  value: string;
  onChange: (hex: string) => void;
  swatches?: string[];
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Pick color"
        className="h-9 w-9 cursor-pointer rounded-full border border-black/10 bg-transparent p-0"
      />
      {swatches.map((hex) => (
        <button
          key={hex}
          type="button"
          onClick={() => onChange(hex)}
          aria-label={`Swatch ${hex}`}
          style={{ backgroundColor: hex }}
          className={`h-6 w-6 rounded-full border border-black/15 transition-transform ${
            value.toLowerCase() === hex.toLowerCase() ? "scale-115 ring-2 ring-[#18181B]" : ""
          }`}
        />
      ))}
    </div>
  );
}

/* 14. Phone Number Input */
export function PhoneNumberInput({
  countryCode,
  number,
  onCountryChange,
  onNumberChange,
}: {
  countryCode: string;
  number: string;
  onCountryChange: (code: string) => void;
  onNumberChange: (num: string) => void;
}) {
  return (
    <div className="flex h-10 overflow-hidden rounded-[10px] border border-black/[0.10] bg-white dark:border-white/[0.12] dark:bg-[#13151A]">
      <select
        value={countryCode}
        onChange={(e) => onCountryChange(e.target.value)}
        aria-label="Country dialing code"
        className="border-r border-black/[0.08] bg-transparent px-2.5 text-[13px] font-medium tabular-nums text-[#18181B] focus:outline-none dark:border-white/10 dark:text-zinc-100"
      >
        <option value="+1">+1</option>
        <option value="+91">+91</option>
        <option value="+44">+44</option>
      </select>
      <input
        type="tel"
        value={number}
        onChange={(e) => onNumberChange(e.target.value)}
        placeholder="555 019 2834"
        className="min-w-0 flex-1 bg-transparent px-3 text-[13.5px] tabular-nums text-[#18181B] placeholder:text-[#52525B] focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-400"
      />
    </div>
  );
}

/* 15. Rating / Star Input */
export function RatingInput({
  value,
  onChange,
  max = 5,
}: {
  value: number;
  onChange: (next: number) => void;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center gap-1">
      {Array.from({ length: max }, (_, idx) => {
        const starVal = idx + 1;
        const filled = starVal <= value;
        return (
          <button
            key={starVal}
            type="button"
            onClick={() => onChange(starVal)}
            aria-label={`Rate ${starVal} of ${max}`}
            className="flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-110"
          >
            <Star
              className={`h-4 w-4 ${
                filled
                  ? "fill-[#C5E86C] text-[#18181B] dark:text-[#C5E86C]"
                  : "text-[#52525B] dark:text-zinc-500"
              }`}
              strokeWidth={1.75}
            />
          </button>
        );
      })}
    </div>
  );
}

/* 16. Signature Pad */
export function SignaturePad({ onClear }: { onClear?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  return (
    <div className="space-y-2">
      <canvas
        ref={canvasRef}
        width={320}
        height={110}
        onPointerDown={(e) => {
          drawing.current = true;
          const ctx = canvasRef.current?.getContext("2d");
          const p = getPos(e);
          ctx?.beginPath();
          ctx?.moveTo(p.x, p.y);
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = canvasRef.current?.getContext("2d");
          if (!ctx) return;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.strokeStyle = "#18181B";
          const p = getPos(e);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }}
        onPointerUp={() => {
          drawing.current = false;
        }}
        className="w-full rounded-[14px] border border-black/[0.10] bg-white dark:border-white/[0.12]"
      />
      <LiquidGlass
        surface="clear"
        onClick={() => {
          const c = canvasRef.current;
          c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
          onClear?.();
        }}
        className="h-8 rounded-full px-3.5 text-[12px] font-medium text-[#18181B] dark:text-zinc-100"
      >
        Clear
      </LiquidGlass>
    </div>
  );
}

/* 17. Inline Editable Text */
export function InlineEditableText({
  value,
  onSave,
}: {
  value: string;
  onSave: (next: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (editing) {
    return (
      <input
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          onSave(draft.trim() || value);
          setEditing(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSave(draft.trim() || value);
            setEditing(false);
          }
        }}
        className="h-8 rounded-lg border border-black/15 bg-white px-2 text-[14px] font-medium text-[#18181B] focus:outline-none dark:border-white/20 dark:bg-[#13151A] dark:text-zinc-100"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setDraft(value);
        setEditing(true);
      }}
      className="truncate rounded-lg px-1.5 py-1 text-left text-[14px] font-medium text-[#18181B] hover:bg-black/[0.04] dark:text-zinc-100 dark:hover:bg-white/[0.06]"
    >
      {value}
    </button>
  );
}

/* 18. Form Field Wrapper */
export function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[12px] font-medium text-[#52525B] dark:text-zinc-400">
        {label}
        {required && <span className="ml-0.5 text-red-600">*</span>}
      </label>
      {children}
      {error && <p className="text-[11.5px] font-medium text-red-600">{error}</p>}
    </div>
  );
}

