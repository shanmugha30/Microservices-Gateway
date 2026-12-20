export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-sm text-muted" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-brand/20 border-t-brand" />
      <span>{label}</span>
    </div>
  );
}
