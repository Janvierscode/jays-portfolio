export default function Loading() {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] place-items-center">
      <div className="text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_60px_hsl(var(--primary)/0.22)]">
          <div className="size-7 animate-pulse rounded-full bg-primary" />
        </div>
        <p className="mt-5 text-sm uppercase text-muted-foreground">
          Loading interface
        </p>
      </div>
    </div>
  );
}
