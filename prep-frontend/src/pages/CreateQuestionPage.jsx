import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import Icon from "../components/Icons";
import Notice from "../components/Notice";

export default function CreateQuestionPage() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!question.trim() || !answer.trim()) {
      setError("Add both a question and an answer before saving.");
      return;
    }

    setSaving(true);
    try {
      await api.post(`/api/v1/topics/${encodeURIComponent(topicId)}/questions`, {
        question: question.trim(),
        answer: answer.trim(),
      });
      setSuccess("Your question was added successfully.");
      setQuestion("");
      setAnswer("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't save your question. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link to={`/topics/${topicId}/questions`} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand">
        <span className="rotate-180"><Icon name="arrow" size={15} /></span> Back to questions
      </Link>
      <div className="mb-7">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand"><Icon name="plus" size={17} /> BUILD YOUR PRACTICE SET</div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Add a question</h1>
        <p className="mt-2 text-muted">Write a clear prompt and a helpful answer to review later.</p>
      </div>
      <form className="space-y-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-card sm:p-8" onSubmit={handleSubmit}>
        {error && <Notice>{error}</Notice>}
        {success && <Notice type="success">{success}</Notice>}
        <div>
          <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="question">Question</label>
          <textarea
            className="field min-h-32 resize-y"
            id="question"
            maxLength={2000}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="For example: What is the difference between..."
            required
            value={question}
          />
          <p className="mt-1 text-right text-xs text-slate-400">{question.length}/2000</p>
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-ink" htmlFor="answer">Answer</label>
          <textarea
            className="field min-h-44 resize-y"
            id="answer"
            maxLength={10000}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Write the key points you want to remember..."
            required
            value={answer}
          />
          <p className="mt-1 text-right text-xs text-slate-400">{answer.length}/10000</p>
        </div>
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
          <button className="button-secondary justify-center" onClick={() => navigate(`/topics/${topicId}/questions`)} type="button">Cancel</button>
          <button className="button-primary justify-center" disabled={saving} type="submit">
            {saving ? "Saving..." : "Save question"}
            {!saving && <Icon name="arrow" size={16} />}
          </button>
        </div>
      </form>
    </div>
  );
}
