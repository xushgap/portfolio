import { SITE_NAME } from "@/lib/site";
import { profile, projects } from "@/content/data";

/**
 * Visible server-rendered view displayed immediately on SSR (before the
 * interactive desktop/phone client shell hydrates). Ensures search engines
 * and users see real, route-specific HTML content with zero hidden sr-only dumps.
 */
export default function SeoContent({ slug = [] }: { slug?: string[] }) {
  const isAbout = slug[0] === "about";
  const isProjects = slug[0] === "projects" && !slug[1];
  const activeProject =
    slug[0] === "projects" && slug[1] ? projects.find((p) => p.slug === slug[1]) : undefined;
  const isOrder = slug[0] === "order";
  const isComments = slug[0] === "comments";

  return (
    <main className="flex min-h-[100dvh] w-full flex-col bg-[#0f1115] text-white">
      <header className="flex items-center gap-4 border-b border-white/10 bg-black/25 px-4 py-2 text-[13px]">
        <a href="/" className="font-semibold tracking-tight text-white">
          {SITE_NAME}
        </a>
        <span className="hidden text-[12px] text-white/50 sm:inline">
          {profile.name} · {profile.role.en}
        </span>
        <nav aria-label="Portfolio" className="ml-auto flex items-center gap-3 text-[12px] text-white/75">
          <a href="/about" className="hover:text-white">About</a>
          <a href="/projects" className="hover:text-white">Projects</a>
          <a href="/cv" className="hover:text-white">CV</a>
          <a href="/order" className="hover:text-white">Order</a>
        </nav>
      </header>

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-12">
        {activeProject ? (
          <article className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-sky-300/80">
              {profile.name} · {activeProject.year}
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{activeProject.name}</h1>
            <p className="text-base text-white/80">{activeProject.summary.en}</p>
            <p className="text-sm text-white/60">{activeProject.summary.uz}</p>
            <div className="space-y-2 pt-2 text-sm leading-relaxed text-white/75">
              {activeProject.body.en.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
            <p className="pt-2 text-xs text-white/55">
              Stack: {activeProject.stack.join(", ")}
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-sm">
              {activeProject.live && (
                <a
                  href={activeProject.live}
                  className="rounded-lg bg-white px-4 py-2 font-medium text-slate-900"
                >
                  Open {activeProject.name}
                </a>
              )}
              {activeProject.telegram && (
                <a
                  href={activeProject.telegram}
                  className="rounded-lg border border-white/20 px-4 py-2 font-medium text-white"
                >
                  Telegram Bot
                </a>
              )}
              <a href="/projects" className="rounded-lg border border-white/15 px-4 py-2 text-white/80">
                ← All Projects
              </a>
            </div>
          </article>
        ) : isAbout ? (
          <article className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              About {profile.name}
            </h1>
            <p className="text-sm text-sky-300/85">
              {profile.role.en} · {profile.location.en}
            </p>
            {profile.bio.en.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-white/80">
                {p}
              </p>
            ))}
            <p className="pt-2 text-sm leading-relaxed text-white/65">{profile.bio.uz[0]}</p>
            <ul className="flex flex-wrap gap-3 pt-3 text-sm">
              {profile.contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="inline-block rounded-lg border border-white/15 px-3 py-1.5 text-white/85"
                  >
                    {c.label}: {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ) : isProjects ? (
          <section className="space-y-5">
            <header>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Projects by {profile.name}
              </h1>
              <p className="mt-2 text-sm text-white/70">
                Web apps, SaaS platforms, Telegram bots, and Mini Apps built by {profile.name}.
              </p>
            </header>
            <div className="grid gap-3 sm:grid-cols-2">
              {projects.map((p) => (
                <a
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25"
                >
                  <h2 className="font-semibold text-white">
                    {p.name} <span className="text-xs font-normal text-white/50">({p.year})</span>
                  </h2>
                  <p className="mt-1 text-xs text-white/70">{p.summary.en}</p>
                </a>
              ))}
            </div>
          </section>
        ) : isOrder ? (
          <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Order a Project — {profile.name}
            </h1>
            <p className="text-sm text-white/75">
              Request a modern website, Telegram bot, Mini App, CRM system, or SaaS product from {profile.name}.
            </p>
            <p className="text-sm text-white/60">
              Loyiha buyurtma qilish: zamonaviy veb-sayt, Telegram bot, CRM va AI integratsiyasi.
            </p>
          </section>
        ) : isComments ? (
          <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-7">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Comments — {SITE_NAME}
            </h1>
            <p className="text-sm text-white/75">
              Leave feedback about {profile.name}’s portfolio ({SITE_NAME}).
            </p>
          </section>
        ) : (
          <section className="space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-sky-300/80">
                {SITE_NAME} · {profile.location.en}
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {profile.name}
              </h1>
              <p className="text-lg text-white/75">
                {profile.role.en} · {profile.role.uz}
              </p>
              <p className="mx-auto max-w-xl pt-1 text-sm leading-relaxed text-white/60">
                {profile.bio.en[0]}
              </p>
            </div>

            <nav aria-label="Main sections" className="flex flex-wrap justify-center gap-2.5 text-sm">
              <a href="/about" className="rounded-lg bg-white px-4 py-2 font-medium text-slate-900">
                About
              </a>
              <a href="/projects" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-medium text-white">
                Projects
              </a>
              <a href="/cv" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-medium text-white">
                CV
              </a>
              <a href="/order" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-medium text-white">
                Order
              </a>
              <a href="/comments" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 font-medium text-white">
                Comments
              </a>
            </nav>

            <section aria-label="Selected projects" className="pt-4">
              <ul className="flex flex-wrap justify-center gap-2 text-xs text-white/65">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={`/projects/${p.slug}`}
                      className="rounded-full border border-white/10 px-3 py-1 hover:border-white/30 hover:text-white"
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </section>
        )}
      </div>
    </main>
  );
}
