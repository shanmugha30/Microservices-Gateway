import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import Loader from "../components/Loader";
import Notice from "../components/Notice";
import TopicCard from "../components/TopicCard";
import Icon from "../components/Icons";

function getTopics(payload) {
  const result = payload?.data ?? payload;
  if (Array.isArray(result)) return result;
  return result?.topics ?? result?.content ?? result?.items ?? [];
}

export default function Dashboard() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    api.get("/api/v1/topics", { signal: controller.signal })
      .then(({ data }) => setTopics(getTopics(data)))
      .catch((requestError) => {
        if (requestError.code !== "ERR_CANCELED") {
          setError(requestError.response?.data?.message || "We couldn't load your topics. Please try again.");
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand"><Icon name="spark" size={16} /> YOUR LEARNING HUB</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Good to see you</h1>
          <p className="mt-2 text-muted">Choose a topic and keep building your interview confidence.</p>
        </div>
        <div className="rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm text-violet-800">
          <span className="font-bold">{topics.length}</span> {topics.length === 1 ? "topic" : "topics"} to explore
        </div>
      </div>

      <section aria-labelledby="topics-heading">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink" id="topics-heading">Your topics</h2>
          <span className="text-sm text-muted">Questions &amp; notes</span>
        </div>
        {loading && <Loader label="Loading your topics..." />}
        {!loading && error && <Notice>{error}</Notice>}
        {!loading && !error && topics.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-brand"><Icon name="book" size={22} /></span>
            <h3 className="font-bold text-ink">No topics yet</h3>
            <p className="mt-2 text-sm text-muted">Topics will appear here once they’re available in your workspace.</p>
          </div>
        )}
        {!loading && !error && topics.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {topics.map((topic, index) => (
              <TopicCard key={topic.id ?? topic.topicId ?? index} topic={topic} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
