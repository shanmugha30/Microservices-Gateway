import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import Icon from "../components/Icons";
import Loader from "../components/Loader";
import Notice from "../components/Notice";

function readNote(payload) {
  const result = payload?.data ?? payload;
  const note = Array.isArray(result) ? result[0] : result?.note ?? result;
  return {
    content: note?.content ?? note?.noteContent ?? "",
    updatedAt: note?.updatedAt ?? note?.lastUpdated ?? note?.updatedOn ?? null,
  };
}

function formatUpdatedAt(value) {
  if (!value) return "Not updated yet";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

export default function NotesPage() {
  const { topicId } = useParams();
  const [note, setNote] = useState({ content: "", updatedAt: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    api.get(`/api/v1/topic/${encodeURIComponent(topicId)}/notes`, { signal: controller.signal })
      .then(({ data }) => setNote(readNote(data)))
      .catch((requestError) => {
        if (requestError.code !== "ERR_CANCELED") {
          setError(requestError.response?.data?.message || "We couldn't load your notes. Please try again.");
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [topicId]);

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/dashboard" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand">
        <span className="rotate-180"><Icon name="arrow" size={15} /></span> All topics
      </Link>
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand"><Icon name="note" size={17} /> YOUR NOTES</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Topic notes</h1>
          <p className="mt-2 text-muted">Your key concepts, reminders, and takeaways.</p>
        </div>
        <Link className="button-primary self-start sm:self-auto" to={`/topics/${topicId}/notes/edit`} state={{ note }}>
          <Icon name="note" size={16} /> Edit notes
        </Link>
      </div>
      {loading && <Loader label="Loading your notes..." />}
      {!loading && error && <Notice>{error}</Notice>}
      {!loading && !error && (
        <article className="min-h-72 rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="font-bold text-ink">Study notes</h2>
            <span className="text-xs text-muted">Updated {formatUpdatedAt(note.updatedAt)}</span>
          </div>
          {note.content ? (
            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">{note.content}</p>
          ) : (
            <div className="flex min-h-48 flex-col items-center justify-center text-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-brand"><Icon name="note" size={22} /></span>
              <h3 className="font-bold text-ink">Your notes are ready</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">Capture useful explanations and reminders so they’re easy to revisit.</p>
              <Link className="mt-4 text-sm font-bold text-brand hover:text-brand-dark" to={`/topics/${topicId}/notes/edit`} state={{ note }}>Write your first note <span aria-hidden="true">→</span></Link>
            </div>
          )}
        </article>
      )}
    </div>
  );
}
