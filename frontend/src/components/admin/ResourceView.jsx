import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import { ACCENTS } from "@/pages/admin/sections";
import { Badge, formatDateTime, Modal, Tag } from "./ui";

function buildRows(section, item) {
  const fieldRows = section.groups
    .flatMap((group) => group.fields)
    .filter((field) => field.type !== "password" && field.name !== section.imageKey)
    .map((field) => ({
      key: field.name,
      label: field.label.replace(/ \(optional\)/, ""),
      type: field.type,
    }));
  const known = new Set(fieldRows.map((row) => row.key));
  const columnRows = section.columns
    .filter((column) => !known.has(column.key))
    .map((column) => ({ key: column.key, label: column.label, type: column.type }));
  const extras = ["readingMinutes", "publishedAt", "createdAt", "updatedAt"]
    .filter((key) => key in item && ![...known, ...columnRows.map((row) => row.key)].includes(key))
    .map((key) => ({
      key,
      label: {
        readingMinutes: "Reading time",
        publishedAt: "Published",
        createdAt: "Created",
        updatedAt: "Last updated",
      }[key],
      type: key === "readingMinutes" ? "minutes" : "datetime",
    }));
  return [...columnRows, ...fieldRows, ...extras];
}

function Value({ type, value }) {
  if (
    value === null ||
    value === undefined ||
    value === "" ||
    (Array.isArray(value) && value.length === 0)
  ) {
    return <span className="text-sage/70">Not set</span>;
  }
  switch (type) {
    case "badge":
    case "select":
      return <Badge value={value} />;
    case "tag":
      return <Tag value={value} />;
    case "datetime":
      return <>{formatDateTime(value)}</>;
    case "bool":
    case "checkbox":
      return <>{value ? "Yes" : "No"}</>;
    case "minutes":
      return <>{value} min</>;
    case "rating":
      return <>{value} / 5</>;
    case "tags":
      return (
        <span className="flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <Tag key={tag} value={tag} />
          ))}
        </span>
      );
    case "image":
      return <img src={value} alt="" className="max-h-48 rounded-xl border border-forest/10" />;
    case "url":
      return (
        <a
          href={value}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 break-all text-mint-dark hover:underline"
        >
          {value} <ExternalLink size={13} />
        </a>
      );
    case "textarea":
      return <p className="whitespace-pre-wrap text-sm leading-6">{value}</p>;
    default:
      return <span className="break-words">{String(value)}</span>;
  }
}

export default function ResourceView({ section, item, canDelete, onEdit, onDelete, onClose }) {
  const accent = ACCENTS[section.accent];
  const rows = buildRows(section, item);
  const cover = section.imageKey ? item[section.imageKey] : null;
  const wideTypes = ["textarea", "tags", "image", "url"];

  return (
    <Modal
      wide
      title={item[section.titleKey] || `${section.singular} #${item.id}`}
      subtitle={`${section.singular} · ID ${item.id}`}
      onClose={onClose}
      footer={
        !section.readOnly && (
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onDelete}
              disabled={!canDelete}
              title={canDelete ? undefined : "You cannot delete your own account"}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-5 py-2.5 text-sm font-extrabold text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={15} /> Delete
            </button>
            <button
              type="button"
              onClick={onEdit}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold transition ${accent.solid}`}
            >
              <Pencil size={15} /> Edit
            </button>
          </div>
        )
      }
    >
      {cover && (
        <img
          src={cover}
          alt=""
          className="mb-6 max-h-72 w-full rounded-2xl border border-forest/10 object-cover"
        />
      )}
      <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.key}
            className={wideTypes.includes(row.type) || row.key === "details" ? "sm:col-span-2" : ""}
          >
            <dt className="text-xs font-extrabold uppercase tracking-widest text-sage/70">
              {row.label}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              <Value
                type={
                  row.type === "title" ||
                  row.type === "text" ||
                  row.type === "slug" ||
                  row.type === "email"
                    ? "text"
                    : row.type
                }
                value={item[row.key]}
              />
            </dd>
          </div>
        ))}
      </dl>
    </Modal>
  );
}
