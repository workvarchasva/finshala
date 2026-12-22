import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { adminApi } from "@/api/client";
import { ACCENTS } from "@/pages/admin/sections";
import FieldInput from "./FieldInput";
import { Modal } from "./ui";

function initialValues(fields, item) {
  return Object.fromEntries(
    fields.map((field) => {
      if (field.type === "password") return [field.name, ""];
      const fallback =
        field.type === "tags" ? [] : field.type === "checkbox" ? false : (field.default ?? "");
      return [field.name, item?.[field.name] ?? fallback];
    }),
  );
}

function SeoPreview({ values }) {
  const title = values.seoTitle || values.title || "Page title";
  const description =
    values.seoDescription ||
    values.excerpt ||
    "Add a description so search engines can show a snippet.";
  const slug = values.slug || "your-post-url";
  return (
    <div className="mb-5 rounded-2xl border border-forest/10 bg-cream p-4 sm:col-span-2">
      <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-sage/70">
        Search result preview
      </p>
      <p className="truncate text-xs text-sage">finshala.com › blog › {slug}</p>
      <p className="truncate text-lg font-semibold text-blue-700">{title}</p>
      <p className="line-clamp-2 text-sm text-ink/70">{description}</p>
    </div>
  );
}

export default function ResourceForm({ section, item, onSaved, onClose }) {
  const accent = ACCENTS[section.accent];
  const isEdit = Boolean(item);
  const fields = useMemo(() => section.groups.flatMap((group) => group.fields), [section]);
  const [values, setValues] = useState(() => initialValues(fields, item));
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [activeGroup, setActiveGroup] = useState(section.groups[0].key);
  const formId = `${section.key}-form`;

  function setValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function groupOf(name) {
    return section.groups.find((group) => group.fields.some((field) => field.name === name))?.key;
  }

  function showErrors(nextErrors) {
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) setActiveGroup(groupOf(first) ?? activeGroup);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const clientErrors = {};
    fields.forEach((field) => {
      const value = values[field.name];
      const missing = Array.isArray(value) ? false : value === "" || value == null;
      if (missing && (field.required || (field.requiredOnCreate && !isEdit))) {
        clientErrors[field.name] = `${field.label.replace(/ \(optional\)/, "")} is required.`;
      }
    });
    if (Object.keys(clientErrors).length > 0) {
      showErrors(clientErrors);
      return;
    }

    const payload = { ...values };
    if (isEdit && !payload.password) delete payload.password;
    fields.forEach((field) => {
      if (typeof payload[field.name] === "string") payload[field.name] = payload[field.name].trim();
    });

    setSaving(true);
    try {
      const { item: saved } = isEdit
        ? await adminApi.update(section.resource, item.id, payload)
        : await adminApi.create(section.resource, payload);
      onSaved(saved, isEdit);
    } catch (error) {
      setFormError(error.message);
      if (Array.isArray(error.details)) {
        showErrors(Object.fromEntries(error.details.map(({ field, message }) => [field, message])));
      }
    } finally {
      setSaving(false);
    }
  }

  const group = section.groups.find((entry) => entry.key === activeGroup) ?? section.groups[0];

  return (
    <Modal
      wide={section.groups.length > 1}
      title={`${isEdit ? "Edit" : "New"} ${section.singular}`}
      subtitle={isEdit ? item[section.titleKey] : section.description}
      onClose={saving ? () => {} : onClose}
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="hidden text-xs text-sage/70 sm:block">Fields marked * are required.</p>
          <div className="ml-auto flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-full border border-forest/10 bg-white px-5 py-2.5 text-sm font-extrabold text-ink transition hover:bg-cream disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              form={formId}
              disabled={saving}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold transition disabled:opacity-60 ${accent.solid}`}
            >
              {saving && <Loader2 size={15} className="animate-spin" />}
              {isEdit ? "Save changes" : `Create ${section.singular}`}
            </button>
          </div>
        </div>
      }
    >
      {section.groups.length > 1 && (
        <div
          role="tablist"
          aria-label="Form sections"
          className="mb-5 flex gap-1 rounded-full bg-cream p-1"
        >
          {section.groups.map((entry) => {
            const hasError = entry.fields.some((field) => errors[field.name]);
            return (
              <button
                key={entry.key}
                type="button"
                role="tab"
                aria-selected={entry.key === activeGroup}
                onClick={() => setActiveGroup(entry.key)}
                className={`relative flex-1 rounded-full px-4 py-2 text-sm font-extrabold transition ${
                  entry.key === activeGroup
                    ? "bg-white text-ink shadow"
                    : "text-sage hover:text-ink"
                }`}
              >
                {entry.label}
                {hasError && (
                  <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {formError && (
        <p
          role="alert"
          className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
        >
          {formError}
        </p>
      )}

      <form id={formId} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        {group.seoPreview && <SeoPreview values={values} />}
        {group.fields.map((field) => (
          <FieldInput
            key={field.name}
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={(value) => setValue(field.name, value)}
            accent={accent}
          />
        ))}
      </form>
    </Modal>
  );
}
