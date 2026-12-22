import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { adminApi } from "@/api/client";
import ResourceForm from "@/components/admin/ResourceForm";
import ResourceView from "@/components/admin/ResourceView";
import { Badge, ConfirmDialog, formatDateTime, Tag } from "@/components/admin/ui";
import useAuth from "@/context/useAuth";
import { ACCENTS } from "./sections";

function Cell({ column, item, section, accent }) {
  const value = item[column.key];
  switch (column.type) {
    case "title":
      return (
        <div className="flex min-w-0 items-center gap-3">
          {section.imageKey && column.key === section.titleKey && (
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg ${accent.chip}`}
            >
              {item[section.imageKey] ? (
                <img src={item[section.imageKey]} alt="" className="h-full w-full object-cover" />
              ) : (
                <section.icon size={16} />
              )}
            </span>
          )}
          <span className="line-clamp-2 font-bold text-ink">{value || "—"}</span>
        </div>
      );
    case "badge":
      return <Badge value={value} />;
    case "tag":
      return <Tag value={value} />;
    case "datetime":
      return <span className="text-sage">{formatDateTime(value)}</span>;
    case "minutes":
      return <span className="text-sage">{value} min</span>;
    case "link":
      return value ? (
        <a
          href={value}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="block max-w-[14rem] truncate font-bold text-mint-dark hover:underline"
        >
          {value.replace(/^https?:\/\/(www\.)?/, "")}
        </a>
      ) : (
        "—"
      );
    case "rating":
      return (
        <span className="font-bold text-ink">
          {"★".repeat(value)}
          <span className="text-sage/40">{"★".repeat(5 - value)}</span>
        </span>
      );
    case "bool":
      return (
        <span className={value ? "font-bold text-mint-dark" : "text-sage/70"}>
          {value ? "Yes" : "No"}
        </span>
      );
    default:
      return <span className="break-words text-ink/70">{value || "—"}</span>;
  }
}

function ActionButtons({ section, item, busy, canDelete, onView, onEdit, onDelete }) {
  const base = "rounded-full p-2 transition disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        aria-label={`View ${item[section.titleKey]}`}
        title="View"
        onClick={onView}
        className={`${base} text-sage hover:bg-cream hover:text-ink`}
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Eye size={16} />}
      </button>
      {!section.readOnly && (
        <>
          <button
            type="button"
            aria-label={`Edit ${item[section.titleKey]}`}
            title="Edit"
            onClick={onEdit}
            className={`${base} text-sage hover:bg-mint/15 hover:text-mint-dark`}
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            aria-label={`Delete ${item[section.titleKey]}`}
            title={canDelete ? "Delete" : "You cannot delete your own account"}
            disabled={!canDelete}
            onClick={onDelete}
            className={`${base} text-sage hover:bg-rose-50 hover:text-rose-700`}
          >
            <Trash2 size={16} />
          </button>
        </>
      )}
    </div>
  );
}

export default function ResourcePage({ section }) {
  const { user } = useAuth();
  const accent = ACCENTS[section.accent];
  const Icon = section.icon;
  const pageSize = section.layout === "grid" ? 12 : 10;

  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [data, setData] = useState({ key: "", items: [], total: 0, error: "" });
  const [busyId, setBusyId] = useState(null);
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [toast, setToast] = useState(null);

  const requestKey = `${page}|${search}|${filter}|${reloadKey}`;
  const loading = data.key !== requestKey;

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchText.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    const controller = new AbortController();
    adminApi
      .list(
        section.resource,
        { page, pageSize, search, status: filter },
        { signal: controller.signal },
      )
      .then((result) =>
        setData({ key: requestKey, items: result.items, total: result.total, error: "" }),
      )
      .catch((error) => {
        if (error.name !== "AbortError")
          setData({ key: requestKey, items: [], total: 0, error: error.message });
      });
    return () => controller.abort();
  }, [section.resource, page, pageSize, search, filter, requestKey]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);
  const totalPages = Math.max(1, Math.ceil(data.total / pageSize));
  const canDeleteItem = (item) => !(section.guardSelf && item.id === user.id);
  const filtersActive = Boolean(searchText || filter);

  async function open(mode, row) {
    setBusyId(row.id);
    try {
      const { item } = await adminApi.get(section.resource, row.id);
      setModal({ mode, item });
    } catch (error) {
      setToast({ type: "error", message: error.message });
    } finally {
      setBusyId(null);
    }
  }

  function handleSaved(_saved, wasEdit) {
    setModal(null);
    setToast({
      type: "success",
      message: wasEdit ? `${section.singular} updated.` : `${section.singular} created.`,
    });
    reload();
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError("");
    try {
      await adminApi.remove(section.resource, confirm.id);
      setConfirm(null);
      setModal(null);
      setToast({ type: "success", message: `${section.singular} deleted.` });
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      reload();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setDeleting(false);
    }
  }

  const actionProps = (item) => ({
    section,
    item,
    busy: busyId === item.id,
    canDelete: canDeleteItem(item),
    onView: () => open("view", item),
    onEdit: () => open("edit", item),
    onDelete: () => {
      setDeleteError("");
      setConfirm(item);
    },
  });

  return (
    <div>
      <div className="overflow-hidden rounded-[24px] border border-forest/10 bg-white shadow-[0_2px_18px_rgba(10,43,42,0.05)]">
        <div className={`h-1.5 bg-gradient-to-r ${accent.bar}`} />
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent.chip}`}
            >
              <Icon size={22} />
            </span>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-ink">{section.label}</h1>
              <p className="text-sm text-sage">{section.description}</p>
            </div>
          </div>
          {!section.readOnly && (
            <button
              type="button"
              onClick={() => setModal({ mode: "create", item: null })}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold shadow-[0_2px_18px_rgba(10,43,42,0.05)] transition ${accent.solid}`}
            >
              <Plus size={16} /> New {section.singular}
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search {section.label}</span>
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sage/70"
          />
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder={section.searchPlaceholder}
            className={`w-full rounded-full border border-forest/15 bg-white py-3 pl-11 pr-4 text-sm placeholder:text-sage/70 outline-none transition focus:ring-2 ${accent.ring}`}
          />
        </label>
        {section.filter && (
          <select
            aria-label={`Filter by ${section.filter.label}`}
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
              setPage(1);
            }}
            className={`rounded-full border border-forest/10 bg-white px-5 py-3 text-sm font-bold text-ink outline-none transition focus:ring-2 ${accent.ring}`}
          >
            <option value="">Any {section.filter.label.toLowerCase()}</option>
            {section.filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
        {filtersActive && (
          <button
            type="button"
            onClick={() => {
              setSearchText("");
              setFilter("");
            }}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-forest/10 bg-white px-5 py-3 text-sm font-bold text-ink/70 transition hover:bg-cream"
          >
            <X size={14} /> Clear
          </button>
        )}
      </div>

      <div className="mt-5" aria-busy={loading}>
        {data.error ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 rounded-[24px] border border-rose-200 bg-rose-50 p-10 text-center"
          >
            <AlertCircle className="text-rose-600" />
            <p className="text-sm font-semibold text-rose-700">{data.error}</p>
            <button
              type="button"
              onClick={reload}
              className="rounded-full bg-rose-600 px-5 py-2 text-sm font-extrabold text-white"
            >
              Try again
            </button>
          </div>
        ) : loading && data.items.length === 0 ? (
          <div
            className="flex items-center justify-center rounded-[24px] border border-forest/10 bg-white p-16"
            role="status"
          >
            <Loader2 className="animate-spin text-sage/70" />
            <span className="sr-only">Loading {section.label}</span>
          </div>
        ) : data.items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-[24px] border border-dashed border-mint/40 bg-white p-14 text-center">
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent.chip}`}
            >
              <Icon size={24} />
            </span>
            <p className="text-lg font-black text-ink">
              {filtersActive ? "No results found" : `No ${section.label.toLowerCase()} yet`}
            </p>
            <p className="max-w-sm text-sm text-sage">
              {filtersActive ? "Try a different search or clear the filters." : section.description}
            </p>
            {!section.readOnly && !filtersActive && (
              <button
                type="button"
                onClick={() => setModal({ mode: "create", item: null })}
                className={`mt-2 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold ${accent.solid}`}
              >
                <Plus size={16} /> New {section.singular}
              </button>
            )}
          </div>
        ) : section.layout === "grid" ? (
          <div
            className={`grid gap-5 sm:grid-cols-2 xl:grid-cols-3 ${loading ? "opacity-60" : ""}`}
          >
            {data.items.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[24px] border border-forest/10 bg-white shadow-[0_2px_18px_rgba(10,43,42,0.05)] transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => open("view", item)}
                  className="block aspect-video w-full overflow-hidden bg-cream"
                >
                  <img
                    src={item[section.imageKey]}
                    alt={item[section.titleKey]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {section.columns
                      .filter((column) => column.type === "badge" || column.type === "tag")
                      .map((column) =>
                        column.type === "badge" ? (
                          <Badge key={column.key} value={item[column.key]} />
                        ) : (
                          <Tag key={column.key} value={item[column.key]} />
                        ),
                      )}
                    {item.isFeatured && (
                      <span className="rounded-full bg-mint/20 px-2.5 py-1 text-xs font-extrabold text-mint-dark">
                        Featured
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 line-clamp-1 text-lg font-black text-ink">
                    {item[section.titleKey]}
                  </h2>
                  <p className="mt-1 text-xs text-sage/70">
                    {formatDateTime(item.updatedAt ?? item.createdAt)}
                  </p>
                  <div className="mt-3 border-t border-forest/10 pt-2">
                    <ActionButtons {...actionProps(item)} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            className={`overflow-x-auto rounded-[24px] border border-forest/10 bg-white shadow-[0_2px_18px_rgba(10,43,42,0.05)] ${loading ? "opacity-60" : ""}`}
          >
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-cream text-xs font-extrabold uppercase tracking-widest text-sage">
                <tr>
                  {section.columns.map((column) => (
                    <th key={column.key} scope="col" className="px-4 py-3.5">
                      {column.label}
                    </th>
                  ))}
                  <th scope="col" className="px-4 py-3.5 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10">
                {data.items.map((item) => (
                  <tr key={item.id} className="transition hover:bg-cream/70">
                    {section.columns.map((column) => (
                      <td key={column.key} className="max-w-xs px-4 py-3.5 align-middle">
                        <Cell column={column} item={item} section={section} accent={accent} />
                      </td>
                    ))}
                    <td className="px-4 py-3.5">
                      <ActionButtons {...actionProps(item)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {data.total > 0 && !data.error && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 text-sm text-sage sm:flex-row">
          <p>
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, data.total)} of{" "}
            {data.total}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="inline-flex items-center gap-1 rounded-full border border-forest/10 bg-white px-4 py-2 font-bold text-ink transition hover:bg-cream disabled:opacity-40"
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <span className="px-2 font-bold text-ink">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="inline-flex items-center gap-1 rounded-full border border-forest/10 bg-white px-4 py-2 font-bold text-ink transition hover:bg-cream disabled:opacity-40"
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}

      {modal?.mode === "view" && (
        <ResourceView
          section={section}
          item={modal.item}
          canDelete={canDeleteItem(modal.item)}
          onClose={() => setModal(null)}
          onEdit={() => setModal({ mode: "edit", item: modal.item })}
          onDelete={() => {
            setDeleteError("");
            setConfirm(modal.item);
          }}
        />
      )}
      {(modal?.mode === "edit" || modal?.mode === "create") && (
        <ResourceForm
          section={section}
          item={modal.item}
          onClose={() => setModal(null)}
          onSaved={handleSaved}
        />
      )}
      {confirm && (
        <ConfirmDialog
          title={`Delete ${section.singular}?`}
          message={`“${confirm[section.titleKey]}” will be permanently removed. This cannot be undone.`}
          busy={deleting}
          error={deleteError}
          onConfirm={handleDelete}
          onClose={() => setConfirm(null)}
        />
      )}

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-[120] flex items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-white shadow-xl ${toast.type === "error" ? "bg-rose-600" : "bg-forest"}`}
        >
          {toast.type === "error" ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          {toast.message}
        </div>
      )}
    </div>
  );
}
