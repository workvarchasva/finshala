export default function ArticleSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status">
      <span className="sr-only">Loading articles</span>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-forest/10 bg-white"
        >
          <div className="h-48 bg-cream" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-1/3 rounded bg-cream" />
            <div className="h-5 w-4/5 rounded bg-cream" />
            <div className="h-3 w-full rounded bg-cream" />
          </div>
        </div>
      ))}
    </div>
  );
}
