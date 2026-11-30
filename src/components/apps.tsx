"use client";

import Order from "@/components/Order";
import Comments from "@/components/Comments";
import { profile, projects, ui } from "@/content/data";
import type { AppId } from "@/lib/os";
import { useOS } from "@/lib/os";
import { AppIcon, MarkdownIcon } from "@/components/icons";

/* ---------- shared bits ---------- */

function H({ children }: { children: React.ReactNode }) {
  return <h1 className="text-[26px] font-semibold tracking-tight text-slate-900">{children}</h1>;
}

function Para({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] leading-[1.75] text-slate-600">{children}</p>;
}

/* ---------- About (bio + facts + contact at the bottom) ---------- */

function About() {
  const lang = useOS((s) => s.lang);
  return (
    <article className="space-y-7">
      <header className="space-y-1.5">
        <H>{profile.name}</H>
        <p className="text-[15px] text-slate-500">
          {profile.role[lang]} · {profile.location[lang]}
        </p>
      </header>

      <div className="space-y-4">
        {profile.bio[lang].map((p, i) => (
          <Para key={i}>{p}</Para>
        ))}
      </div>

      <ul className="divide-y divide-slate-100 border-y border-slate-100">
        {profile.facts.map((f) => (
          <li key={f.key.en} className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 py-2.5">
            <span className="w-24 shrink-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              {f.key[lang]}
            </span>
            <span className="text-[14px] text-slate-700">{f.value[lang]}</span>
          </li>
        ))}
      </ul>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-[15px] font-semibold text-slate-900">{lang === "ru" ? "Резюме" : "Curriculum Vitae"}</h2>
        <p className="mt-1 text-[13px] text-slate-500">{lang === "uz" ? "CV ni brauzerda ko'ring yoki PDF sifatida saqlang." : lang === "ru" ? "Посмотрите резюме онлайн или сохраните его в PDF." : "View my CV online or save it as a PDF."}</p>
        <a href="/cv" target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-[13px] font-medium text-white hover:bg-slate-700">{lang === "uz" ? "CV ni ochish / PDF saqlash" : lang === "ru" ? "Открыть резюме / сохранить PDF" : "View CV / Save PDF"} →</a>
      </section>

      <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-[15px] font-semibold text-slate-900">{lang === "uz" ? "Sertifikatlar" : lang === "ru" ? "Сертификаты" : "Certificates"}</h2>
        <ul className="grid gap-2">
          {[
            { title: "Generative AI Automation", detail: "Vanderbilt University · Coursera · NITXIZDXRAK9", href: "https://www.coursera.org/account/accomplishments/specialization/certificate/NITXIZDXRAK9", verify: false },
            { title: "Coursera · 141ED82F9JA6", detail: "Course certificate", href: "https://www.coursera.org/account/accomplishments/certificate/141ED82F9JA6", verify: false },
            { title: "Coursera · Y328Y7TO4ZNP", detail: "Credential verification", href: "https://coursera.org/verify/Y328Y7TO4ZNP", verify: true },
          ].map((certificate) => (
            <li key={certificate.href} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3">
              <div className="min-w-0 break-words">
                <p className="text-[14px] font-semibold text-slate-900">{certificate.title}</p>
                <p className="mt-0.5 text-[12px] text-slate-500">{certificate.detail}</p>
              </div>
              <a href={certificate.href} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-[12px] font-medium text-slate-700 transition hover:bg-slate-100">
                {certificate.verify ? (lang === "uz" ? "Tekshirish" : lang === "ru" ? "Проверить" : "Verify") : (lang === "uz" ? "Sertifikatni ochish" : lang === "ru" ? "Открыть сертификат" : "View certificate")} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="text-[12px] text-slate-500">{lang === "uz" ? "Kurs sahifasi (sertifikat emas): " : lang === "ru" ? "Страница курса (не сертификат): " : "Course page (not a certificate): "}<a href="https://www.coursera.org/learn/gpt-vision/home/module/2" target="_blank" rel="noopener noreferrer" className="font-medium underline">GPT Vision</a></p>
      </section>

      {/* contact lives at the bottom of the bio */}
      <section id="contact" className="space-y-3 rounded-xl bg-slate-50 p-5">
        <h2 className="text-[15px] font-semibold text-slate-900">{ui.contact[lang]}</h2>
        <Para>{ui.contactNote[lang]}</Para>
        <ul className="grid gap-2">
          {profile.contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 transition hover:border-slate-900"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{c.label}</span>
                <span className="text-[13px] font-medium text-slate-700 group-hover:text-slate-900">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

/* ---------- Projects folder ---------- */

function ProjectsFolder() {
  const lang = useOS((s) => s.lang);
  const open = useOS((s) => s.open);
  return (
    <div className="space-y-4">
      <p className="text-[12px] text-slate-400">
        {projects.length} {ui.files[lang]}
      </p>
      <ul className="grid gap-2.5">
        {projects.map((p) => (
          <li key={p.slug}>
            <button
              onClick={() => open(`project:${p.slug}` as AppId)}
              className="flex w-full items-start gap-3 rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-slate-900 hover:bg-slate-50"
            >
              <MarkdownIcon className="mt-0.5 h-9 w-9 shrink-0" />
              <span className="min-w-0">
                <span className="flex items-baseline gap-2">
                  <span className="truncate text-[14px] font-semibold text-slate-900">{p.name}</span>
                  <span className="font-mono text-[11px] text-slate-400">{p.year}</span>
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{p.summary[lang]}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Single project ---------- */

function ProjectView({ slug }: { slug: string }) {
  const lang = useOS((s) => s.lang);
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <Para>404</Para>;
  return (
    <article className="space-y-6">
      <header className="space-y-1.5">
        <H>{p.name}</H>
        <p className="text-[15px] text-slate-500">
          {p.summary[lang]} · <span className="font-mono text-[13px] text-slate-400">{p.year}</span>
        </p>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-600">
            {s}
          </span>
        ))}
      </div>

      <div className="space-y-3.5">
        {p.body[lang].map((t, i) => (
          <Para key={i}>{t}</Para>
        ))}
      </div>

      {p.live && (
        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-lg bg-slate-900 px-4 py-2 text-[13px] font-medium text-white transition hover:bg-slate-700"
          >
            {(p.liveLabel ?? { uz: "Ochish", en: "Open", ru: "Открыть" })[lang]} →
          </a>
          {p.telegram && (
            <a href={p.telegram} target="_blank" rel="noreferrer" className="inline-block rounded-lg border border-slate-300 px-4 py-2 text-[13px] font-medium hover:bg-slate-100">
              {lang === "uz" ? "Telegram botni ochish" : lang === "ru" ? "Открыть Telegram-бота" : "Open Telegram bot"} →
            </a>
          )}
        </div>
      )}
    </article>
  );
}

/* ---------- registry ---------- */

export function titleFor(id: AppId, lang: "uz" | "en" | "ru"): string {
  if (id.startsWith("project:")) {
    const p = projects.find((x) => x.slug === id.slice(8));
    return p ? `${p.name}.md` : "unknown";
  }
  if (id === "about") return lang === "uz" ? "Men-haqimda.md" : lang === "ru" ? "Обо-мне.md" : "About.md";
  if (id === "projects") return lang === "uz" ? "Loyihalar" : lang === "ru" ? "Проекты" : "Projects";
  if (id === "comments") return lang === "uz" ? "Izohlar" : lang === "ru" ? "Отзывы" : "Comments";
  if (id === "order") return lang === "uz" ? "Buyurtma berish" : lang === "ru" ? "Заказать проект" : "Start a project";
  return id;
}

export function AppBody({ id }: { id: AppId }) {
  if (id.startsWith("project:")) return <ProjectView slug={id.slice(8)} />;
  if (id === "about") return <About />;
  if (id === "projects") return <ProjectsFolder />;
  if (id === "comments") return <Comments />;
  if (id === "order") return <Order />;
  return null;
}

export { AppIcon };
