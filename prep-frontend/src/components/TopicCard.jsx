import { Link } from "react-router-dom";
import Icon from "./Icons";

const accents = [
  "from-violet-100 to-indigo-50 text-violet-700",
  "from-sky-100 to-cyan-50 text-sky-700",
  "from-amber-100 to-orange-50 text-orange-700",
  "from-emerald-100 to-teal-50 text-emerald-700",
];

export default function TopicCard({ topic, index = 0 }) {
  const id = topic.id ?? topic.topicId;
  const name = topic.name ?? topic.topicName ?? "Untitled topic";

  return (
    <article className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accents[index % accents.length]}`}>
        <Icon name="book" size={22} />
      </div>
      <h2 className="text-lg font-bold tracking-tight text-ink">{name}</h2>
      {topic.description && <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{topic.description}</p>}
      <div className="mt-6 grid grid-cols-2 gap-2">
        <Link className="button-primary justify-center !px-3 !py-2.5 text-xs" to={`/topics/${id}/questions`}>
          <Icon name="question" size={15} /> Questions
        </Link>
        <Link className="button-secondary justify-center !px-3 !py-2.5 text-xs" to={`/topics/${id}/notes`}>
          <Icon name="note" size={15} /> Notes
        </Link>
      </div>
    </article>
  );
}
