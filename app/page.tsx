export default function Home() {
  return (
    <div className="relative flex min-h-screen overflow-hidden">
      <div className="top-14 -left-20 absolute bg-[radial-gradient(circle_at_center,_rgba(204,91,47,0.3),_transparent_65%)] rounded-full w-72 h-72 pointer-events-none" />
      <div className="top-0 right-0 absolute bg-[radial-gradient(circle_at_center,_rgba(31,42,51,0.22),_transparent_62%)] w-80 h-80 pointer-events-none" />

      <main className="flex flex-col flex-1 justify-center gap-12 mx-auto px-6 sm:px-10 lg:px-16 py-16 w-full max-w-5xl">
        <section className="space-y-7">
          <p className="inline-block bg-[var(--surface)] px-4 py-1.5 border border-[var(--surface-muted)] rounded-full text-[var(--accent)] text-xs uppercase tracking-[0.14em]">
            Product and Frontend Studio
          </p>
          <h1 className="max-w-3xl font-semibold text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
            We design digital products that feel premium from the first click.
          </h1>
          <p className="opacity-85 max-w-2xl text-base sm:text-lg leading-8">
            Studio Atlas combines design systems, interaction craft, and modern
            frontend engineering to launch products with speed and personality.
          </p>
          <div className="flex sm:flex-row flex-col gap-3 sm:gap-4">
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center bg-[var(--accent)] px-6 py-3 rounded-full font-semibold text-white text-sm transition-transform hover:-translate-y-0.5 duration-200"
            >
              View technical stack
            </a>
            <a
              href="https://vercel.com/templates"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center bg-[var(--surface)] px-6 py-3 border border-[var(--surface-muted)] hover:border-[var(--accent)] rounded-full font-semibold text-sm transition-colors duration-200"
            >
              Explore references
            </a>
          </div>
        </section>

        <section className="gap-4 grid sm:grid-cols-2 lg:grid-cols-3">
          <article className="bg-[var(--surface)] shadow-[0_10px_24px_rgba(31,42,51,0.06)] p-5 border border-[var(--surface-muted)] rounded-2xl">
            <p className="mb-2 font-medium text-[var(--accent)] text-sm">01</p>
            <h2 className="mb-2 font-semibold text-xl">Design Systems</h2>
            <p className="opacity-80 text-sm leading-7">
              Reusable components, tokens, and interaction rules to keep teams
              aligned from first draft to production.
            </p>
          </article>
          <article className="bg-[var(--surface)] shadow-[0_10px_24px_rgba(31,42,51,0.06)] p-5 border border-[var(--surface-muted)] rounded-2xl">
            <p className="mb-2 font-medium text-[var(--accent)] text-sm">02</p>
            <h2 className="mb-2 font-semibold text-xl">Frontend Delivery</h2>
            <p className="opacity-80 text-sm leading-7">
              Fast builds in modern frameworks with clean architecture and
              performance budgets baked into the process.
            </p>
          </article>
          <article className="sm:col-span-2 lg:col-span-1 bg-[var(--surface)] shadow-[0_10px_24px_rgba(31,42,51,0.06)] p-5 border border-[var(--surface-muted)] rounded-2xl">
            <p className="mb-2 font-medium text-[var(--accent)] text-sm">03</p>
            <h2 className="mb-2 font-semibold text-xl">Launch Support</h2>
            <p className="opacity-80 text-sm leading-7">
              Content polish, SEO baseline, and analytics setup so each release
              starts with clear outcomes.
            </p>
          </article>
        </section>
      </main>
    </div>
  )
}
