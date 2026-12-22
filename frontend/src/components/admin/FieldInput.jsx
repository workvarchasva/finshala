import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, X } from "lucide-react";
import { adminApi } from "@/api/client";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function ImageField({ id, value, onChange, accent, label }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!IMAGE_TYPES.includes(file.type)) {
      setError("Choose a JPEG, PNG, WebP or GIF image.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("Image must be 5 MB or smaller.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { url } = await adminApi.uploadImage(file);
      onChange(url);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div
        className={`relative flex min-h-40 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed ${value ? "border-forest/10 bg-cream" : `${accent.soft}`}`}
      >
        {value ? (
          <img src={value} alt={`${label} preview`} className="max-h-64 w-full object-contain" />
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="flex flex-col items-center gap-2 p-8 text-sm font-bold"
          >
            {busy ? <Loader2 className="animate-spin" /> : <ImagePlus />}
            {busy ? "Uploading…" : "Click to upload an image"}
            <span className="text-xs font-medium opacity-70">
              JPEG, PNG, WebP or GIF · up to 5 MB
            </span>
          </button>
        )}
        {busy && value && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <Loader2 className="animate-spin" />
          </div>
        )}
      </div>
      <input
        id={id}
        ref={inputRef}
        type="file"
        accept={IMAGE_TYPES.join(",")}
        onChange={handleFile}
        className="sr-only"
      />
      {value && (
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="rounded-full border border-forest/10 px-4 py-1.5 text-xs font-extrabold text-ink transition hover:bg-cream"
          >
            Replace
          </button>
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 rounded-full border border-rose-200 px-4 py-1.5 text-xs font-extrabold text-rose-700 transition hover:bg-rose-50"
          >
            <Trash2 size={13} /> Remove
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

function TagsField({ id, value, onChange, accent }) {
  const [draft, setDraft] = useState("");

  function add() {
    const tag = draft.trim();
    if (tag && !value.includes(tag) && value.length < 10) onChange([...value, tag]);
    setDraft("");
  }

  return (
    <div className="rounded-xl border border-forest/10 bg-white p-2">
      <div className="flex flex-wrap gap-2">
        {value.map((tag) => (
          <span
            key={tag}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${accent.chip}`}
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => onChange(value.filter((item) => item !== tag))}
            >
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          maxLength={40}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              add();
            }
          }}
          onBlur={add}
          placeholder={value.length ? "Add another…" : "Type a tag and press Enter"}
          className="min-w-32 flex-1 bg-transparent px-2 py-1 text-sm outline-none"
        />
      </div>
    </div>
  );
}

export function toLocalInput(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function FieldInput({ field, value, error, onChange, accent, disabled }) {
  const id = `field-${field.name}`;
  const base = `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-sage/70 outline-none transition focus:ring-2 disabled:bg-cream ${accent.ring} ${error ? "border-rose-400" : "border-forest/15"}`;
  const text = value ?? "";

  let control;
  switch (field.type) {
    case "textarea":
      control = (
        <textarea
          id={id}
          rows={field.rows ?? 4}
          value={text}
          maxLength={field.max}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={`${base} resize-y`}
        />
      );
      break;
    case "select":
      control = (
        <select
          id={id}
          value={text}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={base}
        >
          {!field.required && <option value="">None</option>}
          {field.required && !text && <option value="">Select…</option>}
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
      break;
    case "checkbox":
      control = (
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-forest/10 bg-white px-4 py-3 text-sm font-bold text-ink">
          <input
            id={id}
            type="checkbox"
            checked={Boolean(value)}
            disabled={disabled}
            onChange={(event) => onChange(event.target.checked)}
            className="h-4 w-4 accent-forest"
          />
          {field.label}
        </label>
      );
      break;
    case "image":
      control = (
        <ImageField id={id} value={text} onChange={onChange} accent={accent} label={field.label} />
      );
      break;
    case "tags":
      control = <TagsField id={id} value={value ?? []} onChange={onChange} accent={accent} />;
      break;
    case "datetime":
      control = (
        <input
          id={id}
          type="datetime-local"
          value={toLocalInput(value)}
          disabled={disabled}
          onChange={(event) =>
            onChange(event.target.value ? new Date(event.target.value).toISOString() : "")
          }
          className={base}
        />
      );
      break;
    default:
      control = (
        <>
          <input
            id={id}
            type={
              field.type === "email"
                ? "email"
                : field.type === "password"
                  ? "password"
                  : field.type === "url"
                    ? "url"
                    : "text"
            }
            value={text}
            maxLength={field.max}
            disabled={disabled}
            autoComplete={field.type === "password" ? "new-password" : "off"}
            list={field.suggestions ? `${id}-options` : undefined}
            placeholder={field.placeholder}
            onChange={(event) => onChange(event.target.value)}
            className={base}
          />
          {field.suggestions && (
            <datalist id={`${id}-options`}>
              {field.suggestions.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          )}
        </>
      );
  }

  return (
    <div className={field.span === 2 ? "sm:col-span-2" : ""}>
      {field.type !== "checkbox" && (
        <label
          htmlFor={id}
          className="mb-1.5 flex items-center justify-between text-xs font-extrabold uppercase tracking-widest text-sage"
        >
          <span>
            {field.label}
            {field.required && <span className="text-rose-500"> *</span>}
          </span>
          {field.counter && (
            <span className={text.length > field.max * 0.9 ? "text-mint-dark" : "text-sage/70"}>
              {text.length}/{field.max}
            </span>
          )}
        </label>
      )}
      {control}
      {field.hint && !error && <p className="mt-1.5 text-xs text-sage/70">{field.hint}</p>}
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}
