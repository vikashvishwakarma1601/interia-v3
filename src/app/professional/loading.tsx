export default function ProfessionalLoading() {
  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="h-10 w-64 animate-pulse rounded-full bg-card/80" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-2xl bg-card/80"
          />
        ))}
      </div>
    </div>
  );
}
