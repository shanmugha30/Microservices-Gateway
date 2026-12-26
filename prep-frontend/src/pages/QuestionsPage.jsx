import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import Icon from "../components/Icons";
import Loader from "../components/Loader";
import Notice from "../components/Notice";

const PAGE_SIZE = 5;

function parseQuestions(payload) {
  const result = payload?.data ?? payload;
  const questions = Array.isArray(result)
    ? result
    : result?.questions ?? result?.content ?? result?.items ?? result?.topic?.questions ?? [];
  return {
    questions,
    hasNext: result?.hasNext ?? false,
    nextCursor: result?.nextCursor ?? null,
  };
}

export default function QuestionsPage() {
  const { topicId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasNext, setHasNext] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadingRef = useRef(false);
  const controllerRef = useRef(null);

  const loadQuestions = useCallback(async (currentCursor) => {
    const controller = new AbortController();
    controllerRef.current = controller;
    loadingRef.current = true;
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/api/v1/topic/${encodeURIComponent(topicId)}`, {
        params: { cursor: currentCursor, size: PAGE_SIZE },
        signal: controller.signal,
      });
      const result = parseQuestions(data);
      setQuestions(prev =>
        currentCursor === null ? result.questions : [...prev, ...result.questions]
      );
      setCursor(result.nextCursor);
      setHasNext(result.hasNext);
    } catch (requestError) {
      if (requestError.code !== "ERR_CANCELED") {
        setError(requestError.response?.data?.message || "We couldn't load the questions. Please try again.");
      }
    } finally {
      if (!controller.signal.aborted) {
        loadingRef.current = false;
        setLoading(false);
        if (controllerRef.current === controller) controllerRef.current = null;
      }
    }
  }, [topicId]);

  useEffect(() => {
    setQuestions([]);
    setCursor(null);
    setHasNext(true);
    loadQuestions(null);
    return () => {
      controllerRef.current?.abort();
      controllerRef.current = null;
      loadingRef.current = false;
    };
  }, [loadQuestions]);

  const handleLoadMore = () => {
    if (!hasNext || loadingRef.current) return;
    loadQuestions(cursor);
  };

   return (
    <div className="mx-auto max-w-4xl">

      {/* Back to dashboard */}
      <Link
        to="/dashboard"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand"
      >
        <span className="rotate-180">
          <Icon name="arrow" size={15} />
        </span>
        All topics
      </Link>

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand">
            <Icon name="question" size={17} />
            PRACTICE SET
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Interview questions
          </h1>

          <p className="mt-2 text-muted">
            Review questions and strengthen your answers.
          </p>
        </div>

        <Link
          className="button-primary self-start sm:self-auto"
          to={`/topics/${topicId}/questions/new`}
        >
          <Icon name="plus" size={17} />
          Add question
        </Link>
      </div>

      {/* Initial loading */}
      {loading && questions.length === 0 && (
        <Loader label="Loading questions..." />
      )}

      {/* Error */}
      {error && (
        <Notice>{error}</Notice>
      )}

      {/* Empty state */}
      {!loading && !error && questions.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">

          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-brand">
            <Icon name="question" size={22} />
          </span>

          <h2 className="font-bold text-ink">
            Nothing to practice yet
          </h2>

          <p className="mt-2 text-sm text-muted">
            Add your first question to start building a practice set.
          </p>

          <Link
            className="button-primary mt-5"
            to={`/topics/${topicId}/questions/new`}
          >
            <Icon name="plus" size={16} />
            Create a question
          </Link>
        </div>
      )}

      {/* Questions */}
      {questions.length > 0 && (
        <>
          <div className="space-y-4">

            {questions.map((item, index) => (
              <article
                key={item.id ?? item.questionId ?? index}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-7"
              >

                <div className="mb-4 flex items-center gap-2">

                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-xs font-bold text-brand">
                    {index + 1}
                  </span>

                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                    Question
                  </span>

                </div>

                <h2 className="text-lg font-bold leading-7 text-ink">
                  {item.question ??
                    item.questionText ??
                    item.title ??
                    "Question"}
                </h2>

                <div className="mt-5 border-t border-slate-100 pt-4">

                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-emerald-700">
                    <Icon name="check" size={15} />
                    Suggested answer
                  </p>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                    {item.answer ??
                      item.answerText ??
                      "No answer has been added yet."}
                  </p>

                </div>

              </article>
            ))}

          </div>

          {/* Cursor pagination */}
          {hasNext && (
            <div className="mt-8 flex justify-center">

              <button
                type="button"
                onClick={handleLoadMore}
                disabled={loading}
                className="button-primary disabled:opacity-50"
              >
                {loading ? "Loading..." : "Load More Questions"}
              </button>

            </div>
          )}

          {/* All questions loaded */}
          {!hasNext && !loading && (
            <p className="mt-8 text-center text-sm text-muted">
              You've reached the end of the questions.
            </p>
          )}

        </>
      )}

    </div>
  );
}
