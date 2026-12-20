import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import Icon from "../components/Icons";
import Loader from "../components/Loader";
import Notice from "../components/Notice";

function extractContent(payload) {
  const result = payload?.data ?? payload;
  const note = Array.isArray(result) ? result[0] : result?.note ?? result;
  return note?.content ?? note?.noteContent ?? "";
}

export default function EditNotePage() {
  const { topicId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [content, setContent] = useState(location.state?.note?.content ?? "");
  const [loading, setLoading] = useState(!location.state?.note);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (location.state?.note) return undefined;
    const controller = new AbortController();
    api.get(`/api/v1/topic/${encodeURIComponent(topicId)}/notes`, { signal: controller.signal })
      .then(({ data }) => setContent(extractContent(data)))
      .catch((requestError) => {
        if (requestError.code !== "ERR_CANCELED") {
          setError(requestError.response?.data?.message || "We couldn't load your existing note.");
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [location.state, topicId]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      await api.post(`/api/v1/topic/${encodeURIComponent(topicId)}/notes`, {
        content: content.trim(),
      });
      setSuccess("Your notes were saved successfully.");
      window.setTimeout(() => navigate(`/topics/${topicId}/notes`, { replace: true }), 900);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't save your notes. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link to={`/topics/${topicId}/notes`} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand">
        <span className="rotate-180"><Icon name="arrow" size={15} /></span> Back to notes
      </Link>
      <div className="mb-7">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand"><Icon name="note" size={17} /> YOUR STUDY SPACE</div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Edit your notes</h1>
        <p className="mt-2 text-muted">Keep your most useful ideas in one easy-to-find place.</p>
      </div>
      {loading ? <Loader label="Loading your note..." /> : (
        <form className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-7" onSubmit={handleSubmit}>
          {error && <Notice className="mb-4">{error}</Notice>}
          {success && <Notice type="success" className="mb-4">{success}</Notice>}
          <label className="mb-3 block text-sm font-semibold text-ink" htmlFor="note-content">Note content</label>
          <textarea
            className="field min-h-[50vh] resize-y leading-7"
            id="note-content"
            maxLength={30000}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Add concepts, examples, or reminders you want to revisit..."
            value={content}
          />
          <div className="mt-2 text-right text-xs text-slate-400">{content.length}/30000</div>
          <div className="mt-5 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
            <button className="button-secondary justify-center" onClick={() => navigate(`/topics/${topicId}/notes`)} type="button">Cancel</button>
            <button className="button-primary justify-center" disabled={saving} type="submit">
              {saving ? "Saving..." : "Save notes"}
              {!saving && <Icon name="check" size={16} />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
