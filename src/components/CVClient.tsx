"use client";

import { useOS } from "@/lib/os";
import { ThemeSwitch, LangSwitch } from "@/components/chrome";

export default function CVClient() {
  const theme = useOS((s) => s.theme);
  const ru = useOS((s) => s.lang) === "ru";
  return (
    <main data-theme={theme} className="cv-theme min-h-screen bg-[#e9e9ec] px-4 py-8 text-[#25252b] print:bg-white print:p-0">
      <div className="mx-auto mb-5 flex max-w-[800px] items-center justify-between gap-3 print:hidden">
        <a href="/" className="text-sm font-medium hover:underline">{ru ? "← Портфолио" : "← Portfolio"}</a>
        <div className="flex items-center gap-2">
          <LangSwitch dark />
          <ThemeSwitch onSurface />
          <button onClick={() => window.print()} className="rounded-lg bg-[#831e2b] px-5 py-2.5 text-sm font-semibold text-white">
            {ru ? "Скачать / сохранить PDF" : "Download / Save as PDF"}
          </button>
        </div>
      </div>
      <article className="mx-auto max-w-[800px] bg-white px-10 py-12 shadow-lg sm:px-14 print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b-2 border-[#831e2b] pb-5">
          <h1 className="text-3xl font-bold tracking-tight">SHOXJAHON BEKCHANOV</h1>
          <p className="mt-1 text-sm font-semibold text-[#831e2b]">{ru ? "Младший full-stack разработчик | AI Engineering" : "Junior Full-Stack Developer | AI Engineering"}</p>
          <p className="mt-3 text-xs leading-6">{ru ? "Хива, Узбекистан | " : "Khiva, Uzbekistan | "}<a href="mailto:bekchanovv1@gmail.com">bekchanovv1@gmail.com</a> | <a href="https://t.me/shbvv1">Telegram: @shbvv1</a></p>
          <p className="text-xs"><a href="https://github.com/xushgap">github.com/xushgap</a> | <a href="https://shoxjahonos.vercel.app/">{ru ? "Сайт-портфолио" : "Portfolio website"}</a> | <a href="https://www.fiverr.com/shbvv1">Fiverr: shbvv1</a></p>
        </header>
        <div className="space-y-5 pt-5 text-[13px] leading-[1.55] print:space-y-3 print:pt-4 print:text-[11px] print:leading-[1.4]">
          <section><h2 className="mb-2 text-sm font-bold tracking-widest text-[#831e2b]">{ru ? "О СЕБЕ" : "PROFILE"}</h2><p>{ru ? "Начинающий full-stack разработчик. Создаю сайты, веб-приложения, Telegram-боты, CRM-системы и SaaS-продукты. Интересуюсь адаптивными интерфейсами, базами данных, AI Engineering, интеграцией LLM и автоматизацией. Развиваю технические навыки через самостоятельные проекты и фриланс." : "Early-career full-stack developer building websites, web applications, Telegram bots, CRM dashboards and SaaS products. Interested in responsive interfaces, database-backed applications, AI engineering, LLM integration and automation. Developing technical skills through independent projects and freelance work."}</p></section>
          <section><h2 className="mb-2 text-sm font-bold tracking-widest text-[#831e2b]">{ru ? "ТЕХНИЧЕСКИЕ НАВЫКИ" : "TECHNICAL SKILLS"}</h2><p><b>{ru ? "Основы:" : "Core:"}</b>{ru ? " HTML5, CSS3, JavaScript и Python (изучаю)" : " HTML5, CSS3, JavaScript and Python (learning)"}</p><p><b>{ru ? "Опыт фронтенд-разработки:" : "Front-end project experience:"}</b>{ru ? " TypeScript, React, Next.js, Tailwind CSS, Vite, Zustand, Framer Motion, Three.js, адаптивный дизайн" : " TypeScript, React, Next.js, Tailwind CSS, Vite, Zustand, Framer Motion, Three.js, responsive design"}</p><p><b>{ru ? "Бэкенд и базы данных:" : "Back-end & databases:"}</b>{ru ? " Supabase, PostgreSQL, интеграция API, аутентификация, Google OAuth, приложения с базами данных" : " Supabase, PostgreSQL, API integration, authentication, Google OAuth, database-backed applications"}</p><p><b>Telegram:</b> Telegram Bot API, Mini Apps</p><p><b>{ru ? "AI Engineering (проектный опыт и обучение):" : "AI Engineering (project experience & learning):"}</b>{ru ? " Интеграция LLM API, Groq API, промпт-инжиниринг, ИИ-чат-боты, поиск на основе ИИ, автоматизация" : " LLM API integration, Groq API, prompt engineering, AI chatbots, AI-powered search, workflow automation"}</p><p><b>{ru ? "Разработка приложений:" : "Application development:"}</b>{ru ? " CRM-панели, SaaS, админ-панели, профили пользователей, многопользовательские интерфейсы" : " CRM dashboards, SaaS, admin panels, user profiles, multiplayer interfaces"}</p><p><b>{ru ? "Инструменты и рабочие процессы:" : "Tools & workflow:"}</b>{ru ? " Git, GitHub, Vercel, развёртывание веб-приложений, прототипирование интерфейсов" : " Git, GitHub, Vercel, web deployment, UI prototyping"}</p></section>
          <section><h2 className="mb-2 text-sm font-bold tracking-widest text-[#831e2b]">{ru ? "ИЗБРАННЫЕ ПРОЕКТЫ" : "SELECTED PROJECTS"}</h2>
            <div className="space-y-3 print:space-y-2">
              <div><b>{ru ? "BotForge | SaaS-платформа для создания Telegram-ботов" : "BotForge | SaaS platform for Telegram bot creation"}</b><p>{ru ? "Разработал концепцию и интерфейс веб-продукта для настройки и управления Telegram-ботами с облачной инфраструктурой и управлением аккаунтами. " : "Developed a web product concept and interface for configuring and managing Telegram bots, with cloud-based infrastructure and account workflows. "}<a className="underline" href="https://botforge-creator.vercel.app/">{ru ? "Открыть сайт" : "Live website"}</a></p></div>
              <div><b>{ru ? "UzbeCards | Карточная игра в Telegram" : "UzbeCards | Telegram card-game Mini App"}</b><p>{ru ? "Создал карточную игру с режимом игры с друзьями, поиском соперников онлайн, рейтингом, профилями и настраиваемым оформлением карт. " : "Built a card-game experience featuring friend play, online matchmaking, player rankings, profiles, and customizable card skins. "}<a className="underline" href="https://t.me/UzbeCards_Bot">{ru ? "Приложение в Telegram" : "Telegram app"}</a></p></div>
              <div><b>{ru ? "NextGen English | Обучение и управление группами" : "NextGen English | Learning and group management platform"}</b><p>{ru ? "Регистрация по группам, посещаемость, задания, оценки, рейтинг и Google OAuth. " : "Group registration, attendance, assignments, grading, rankings and Google OAuth. "}<a className="underline" href="https://nextgen-english.vercel.app">{ru ? "Открыть сайт" : "Live website"}</a></p></div>
              <div><b>{ru ? "FoodRadar AI | Сравнение цен на еду" : "FoodRadar AI | Food price comparison"}</b><p>{ru ? "Веб-сервис и Telegram-бот с Supabase и Groq для поиска меню и сравнения цен. " : "Web and Telegram experience using Supabase and Groq for menu discovery and price comparison. "}<a className="underline" href="https://foodradar-ai-uz.vercel.app/">{ru ? "Открыть сайт" : "Live website"}</a></p></div>
              <div><b>{ru ? "PMML Landing Page | Интерактивный веб-проект" : "PMML Landing Page | Interactive web experience"}</b><p>{ru ? "Создал промо-лендинг для Telegram-бота с интерактивной визуализацией и 3D-оформлением. " : "Created a promotional landing page for a Telegram chatbot, using interactive visuals and a 3D-inspired presentation. "}<a className="underline" href="https://pmml-chatbot.vercel.app/">{ru ? "Открыть сайт" : "Live website"}</a></p></div>
            </div>
          </section>
          <section><h2 className="mb-2 text-sm font-bold tracking-widest text-[#831e2b]">{ru ? "ОБРАЗОВАНИЕ" : "EDUCATION"}</h2><p>{ru ? "Школьник | Хива, Узбекистан" : "School student | Khiva, Uzbekistan"}</p><p>{ru ? "Дополнительное обучение в Al-Xorazmiy Vorislari. Самостоятельно изучаю программирование и веб-разработку." : "Additional studies at Al-Xorazmiy Vorislari. Continuing independent study in programming and web development."}</p></section>
          <section><h2 className="mb-2 text-sm font-bold tracking-widest text-[#831e2b]">{ru ? "ЯЗЫКИ" : "LANGUAGES"}</h2><p>{ru ? "Узбекский — родной | Английский — изучаю | Русский — использую в общении" : "Uzbek — Native | English — Learning | Russian — Used in communication"}</p></section>
        </div>
      </article>
      <style jsx global>{`@media print { @page { size: A4; margin: 14mm; } html, body { background: white !important; } a { color: inherit; text-decoration: none; } }`}</style>
    </main>
  );
}
