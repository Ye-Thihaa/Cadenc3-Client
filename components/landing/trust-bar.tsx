const companies = ["Northwind", "Vertex Labs", "Orbit & Co", "Fieldstone", "Kestrel", "Amberline"]

export function TrustBar() {
  return (
    <section className="border-y border-border bg-background py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center text-xs uppercase tracking-widest text-muted-foreground">
          Built for teams shipping like these
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {companies.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold tracking-tight text-foreground/60"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
