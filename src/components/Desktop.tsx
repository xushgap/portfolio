"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useDragControls } from "framer-motion";
import { useOS, DESKTOP_ICONS, defaultIconPos, type AppId, type WindowState } from "@/lib/os";
import { AppBody, titleFor } from "@/components/apps";
import { AppIcon } from "@/components/icons";
import { profile, ui } from "@/content/data";
import { getWallpaper, wallpapers } from "@/content/wallpapers";
import { Clock, LangSwitch, ThemeSwitch } from "@/components/chrome";

const WIDTH: Partial<Record<string, number>> = { about: 660, projects: 620, comments: 540, order: 570 };
const widthFor = (id: AppId) => (id.startsWith("project:") ? 600 : WIDTH[id] ?? 560);

const EASE_MAC = [0.32, 0.72, 0, 1] as const;
const SPRING_WINDOW = { type: "spring", stiffness: 360, damping: 30, mass: 0.8 } as const;
const SPRING_DOCK = { type: "spring", stiffness: 420, damping: 24 } as const;

/* ---------------- draggable desktop icon ---------------- */

function DesktopIcon({
  id,
  index,
  bounds,
  dark,
}: {
  id: AppId;
  index: number;
  bounds: React.RefObject<HTMLDivElement>;
  dark: boolean;
}) {
  const open = useOS((s) => s.open);
  const lang = useOS((s) => s.lang);
  const stored = useOS((s) => s.iconPos[id]);
  const setIconPos = useOS((s) => s.setIconPos);

  const start = stored ?? defaultIconPos(id);
  const x = useMotionValue(start.x);
  const y = useMotionValue(start.y);
  const dragging = useRef(false);

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={bounds}
      dragElastic={0.04}
      style={{ x, y, left: 0, top: 0 }}
      initial={{ opacity: 0, scale: 0.82 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.05 * index, ease: EASE_MAC }}
      className="absolute z-[1] touch-none"
      onDragStart={() => {
        dragging.current = true;
      }}
      onDragEnd={() => {
        setIconPos(id, x.get(), y.get());
        setTimeout(() => (dragging.current = false), 150);
      }}
      whileDrag={{ scale: 1.08, zIndex: 20 }}
    >
      <motion.button
        whileHover={{ scale: 1.06, y: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={SPRING_DOCK}
        onClick={() => {
          if (!dragging.current) open(id);
        }}
        className={`group flex w-[88px] cursor-pointer flex-col items-center gap-1.5 rounded-lg p-2 text-center transition-colors duration-200 focus:outline-none ${
          dark ? "hover:bg-white/10 focus:bg-white/15" : "hover:bg-black/5 focus:bg-black/10"
        }`}
      >
        <AppIcon id={id} className="h-12 w-12 drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]" />
        <span
          className={`rounded px-1.5 py-0.5 text-[11.5px] font-medium leading-tight transition-colors duration-200 ${
            dark ? "text-white/90 group-hover:bg-white/15" : "text-slate-800 group-hover:bg-black/10"
          }`}
        >
          {titleFor(id, lang)}
        </span>
      </motion.button>
    </motion.div>
  );
}

/* ---------------- window ---------------- */

function Window({
  w,
  isFocused,
  bounds,
}: {
  w: WindowState;
  isFocused: boolean;
  bounds: React.RefObject<HTMLDivElement>;
}) {
  const focus = useOS((s) => s.focus);
  const close = useOS((s) => s.close);
  const minimize = useOS((s) => s.minimize);
  const move = useOS((s) => s.move);
  const lang = useOS((s) => s.lang);

  const x = useMotionValue(w.x);
  const y = useMotionValue(w.y);
  const dragControls = useDragControls();

  return (
    <motion.div
      drag={!w.min}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={bounds}
      dragElastic={0.03}
      style={{ x, y, zIndex: w.z, width: widthFor(w.id), left: 0, top: 0 }}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.24, ease: EASE_MAC } }}
      onPointerDown={() => {
        if (!w.min) focus(w.id);
      }}
      onDragEnd={() => move(w.id, x.get(), y.get())}
      aria-hidden={w.min}
      className={`absolute max-w-[calc(100vw-40px)] ${w.min ? "pointer-events-none" : ""}`}
    >
      <motion.section
        aria-label={titleFor(w.id, lang)}
        initial={{ opacity: 0, scale: 0.88, y: 24 }}
        animate={
          w.min
            ? {
                opacity: 0,
                scale: 0.42,
                y: 220,
                transition: { duration: 0.28, ease: EASE_MAC },
              }
            : {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: SPRING_WINDOW,
              }
        }
        exit={{
          opacity: 0,
          scale: 0.86,
          y: 18,
          transition: { duration: 0.22, ease: EASE_MAC },
        }}
        style={{ transformOrigin: "50% 60%" }}
        className={`theme-surface overflow-hidden rounded-xl border bg-white transition-shadow duration-300 ${
          isFocused
            ? "border-black/15 shadow-[0_28px_80px_-14px_rgba(0,0,0,0.52)]"
            : "border-black/10 shadow-[0_16px_45px_-12px_rgba(0,0,0,0.34)]"
        }`}
      >
        <div
          onPointerDown={(e) => dragControls.start(e)}
          onDoubleClick={() => close(w.id)}
          className="group/bar flex cursor-grab touch-none items-center gap-2 border-b border-slate-200 bg-slate-50/90 px-3.5 py-2.5 active:cursor-grabbing"
        >
          <div className="flex gap-1.5">
            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.88 }}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => close(w.id)}
              aria-label={lang === "uz" ? "Yopish" : lang === "ru" ? "Закрыть" : "Close"}
              title={lang === "uz" ? "Yopish" : lang === "ru" ? "Закрыть" : "Close"}
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff5f57] text-[8px] font-bold leading-none text-[#7a0b06] opacity-100 transition hover:brightness-95"
            >
              <span className="opacity-0 transition-opacity duration-150 group-hover/bar:opacity-100">✕</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.88 }}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => minimize(w.id)}
              aria-label={lang === "uz" ? "Yig'ish" : lang === "ru" ? "Свернуть" : "Minimize"}
              title={lang === "uz" ? "Yig'ish" : lang === "ru" ? "Свернуть" : "Minimize"}
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#febc2e] text-[9px] font-bold leading-none text-[#7a5200] transition hover:brightness-95"
            >
              <span className="opacity-0 transition-opacity duration-150 group-hover/bar:opacity-100">–</span>
            </motion.button>
            <span className="h-3.5 w-3.5 rounded-full bg-[#dfe3e8]" />
          </div>
          <span className="mx-auto select-none pr-8 text-[12.5px] font-medium text-slate-500">
            {titleFor(w.id, lang)}
          </span>
        </div>

        <div className="max-h-[min(62vh,560px)] overflow-y-auto px-6 pb-6 pt-5">
          <AppBody id={w.id} />
        </div>
      </motion.section>
    </motion.div>
  );
}

/* ---------------- wallpaper picker ---------------- */

function WallpaperPicker({ dark }: { dark: boolean }) {
  const [open, setOpen] = useState(false);
  const current = useOS((s) => s.wallpaper);
  const setWallpaper = useOS((s) => s.setWallpaper);
  const resetIcons = useOS((s) => s.resetIcons);
  const lang = useOS((s) => s.lang);

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 text-[12px] font-medium transition-colors duration-200 ${
          dark ? "text-white/60 hover:text-white" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        <span
          className="h-3 w-3 rounded-full border border-white/40 transition-transform duration-200"
          style={{ background: getWallpaper(current).swatch }}
        />
        {lang === "uz" ? "Fon" : lang === "ru" ? "Обои" : "Wallpaper"}
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-[1000]" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -6 }}
              transition={{ duration: 0.18, ease: EASE_MAC }}
              style={{ transformOrigin: "top right" }}
              className="theme-surface absolute right-0 top-7 z-[1001] w-[230px] max-h-[70vh] overflow-y-auto rounded-xl border border-black/10 bg-white/95 p-2 shadow-2xl backdrop-blur-sm"
            >
              {wallpapers.map((w) => (
                <button
                  key={w.id}
                  onClick={() => {
                    setWallpaper(w.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[12.5px] transition-colors duration-150 hover:bg-slate-100 ${
                    getWallpaper(current).id === w.id ? "text-slate-900" : "text-slate-600"
                  }`}
                >
                  <span
                    className="h-8 w-12 shrink-0 rounded-md border border-black/10 transition-transform duration-150"
                    style={{ background: w.swatch }}
                  />
                  <span className="flex-1">{w.name[lang]}</span>
                  {getWallpaper(current).id === w.id && <span className="text-[11px] text-slate-400">✓</span>}
                </button>
              ))}
              <div className="mt-1 border-t border-slate-200 pt-1">
                <button
                  onClick={() => {
                    resetIcons();
                    setOpen(false);
                  }}
                  className="w-full rounded-lg px-2 py-1.5 text-left text-[12px] text-slate-500 transition-colors duration-150 hover:bg-slate-100"
                >
                  {lang === "uz" ? "Ikonkalarni tartiblash" : lang === "ru" ? "Упорядочить значки" : "Tidy up icons"}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- shell ---------------- */

export default function Desktop() {
  const windows = useOS((s) => s.windows);
  const lang = useOS((s) => s.lang);
  const closeAll = useOS((s) => s.closeAll);
  const open = useOS((s) => s.open);
  const wallpaperId = useOS((s) => s.wallpaper);
  const bounds = useRef<HTMLDivElement>(null);

  const wp = getWallpaper(wallpaperId);
  const dark = wp.dark;
  const visible = windows.filter((w) => !w.min);
  const topZ = visible.reduce((max, w) => (w.z > max ? w.z : max), -1);

  return (
    <div
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${
        dark ? "bg-[#0f1115]" : "bg-[#e8e5e0]"
      }`}
    >
      {/* smooth wallpaper crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={wp.id}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0"
          style={{ background: wp.css }}
        />
      </AnimatePresence>

      {/* menu bar */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_MAC }}
        className={`relative z-[999] flex items-center gap-4 border-b px-4 py-1.5 backdrop-blur-sm transition-colors duration-300 ${
          dark ? "border-white/10 bg-black/25 text-white" : "border-black/10 bg-white/50 text-slate-900"
        }`}
      >
        <button onClick={closeAll} className="text-[13px] font-semibold tracking-tight transition-opacity hover:opacity-70">
          ShoxjahonOS
        </button>
        <span className={`hidden text-[12px] sm:inline ${dark ? "text-white/45" : "text-slate-500"}`}>
          {profile.role[lang]}
        </span>
        <div className="ml-auto flex items-center gap-4">
          <WallpaperPicker dark={dark} />
          <ThemeSwitch />
          <LangSwitch dark={!dark} />
          <Clock light={dark} dark={!dark} />
        </div>
      </motion.header>

      {/* desktop surface */}
      <div ref={bounds} className="relative h-[calc(100%-34px)] w-full">
        {DESKTOP_ICONS.map((id, i) => (
          <DesktopIcon key={id} id={id} index={i} bounds={bounds} dark={dark} />
        ))}

        {/* Keep minimized windows mounted so both minimize and close animate smoothly */}
        <AnimatePresence>
          {windows.map((w) => (
            <Window key={w.id} w={w} isFocused={!w.min && w.z === topZ} bounds={bounds} />
          ))}
        </AnimatePresence>

        {/* centered identity overlay fades cleanly when windows open/close */}
        <AnimatePresence>
          {visible.length === 0 && (
            <motion.div
              key="desktop-hero"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_MAC }}
              className="pointer-events-none absolute inset-0 z-0"
            >
              <section
                aria-label={profile.name}
                className="flex h-full flex-col items-center justify-center px-6 text-center"
              >
                <p
                  className={`text-[11px] font-medium uppercase tracking-[0.22em] ${
                    dark ? "text-white/55" : "text-slate-600/80"
                  }`}
                >
                  ShoxjahonOS · {profile.location[lang]}
                </p>
                <h1
                  className={`mt-2 text-3xl font-semibold tracking-tight sm:text-5xl ${
                    dark ? "text-white/95 drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]" : "text-slate-900/90"
                  }`}
                >
                  {profile.name}
                </h1>
                <p
                  className={`mt-2 max-w-md text-[14px] sm:text-[15px] ${
                    dark ? "text-white/70" : "text-slate-700/85"
                  }`}
                >
                  {profile.role[lang]} — Web Apps, Telegram Bots, CRM, SaaS &amp; AI
                </p>
                <nav
                  aria-label="Portfolio sections"
                  className="pointer-events-auto mt-5 flex flex-wrap justify-center gap-2 text-[12.5px] font-medium"
                >
                  <motion.a
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_DOCK}
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      open("about");
                    }}
                    className={`rounded-full border px-3.5 py-1.5 backdrop-blur-sm transition-colors duration-200 ${
                      dark
                        ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                        : "border-black/15 bg-white/60 text-slate-800 hover:bg-white/85"
                    }`}
                  >
                    {lang === "uz" ? "Men haqimda" : lang === "ru" ? "Обо мне" : "About"}
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_DOCK}
                    href="/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      open("projects");
                    }}
                    className={`rounded-full border px-3.5 py-1.5 backdrop-blur-sm transition-colors duration-200 ${
                      dark
                        ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                        : "border-black/15 bg-white/60 text-slate-800 hover:bg-white/85"
                    }`}
                  >
                    {lang === "uz" ? "Loyihalar" : lang === "ru" ? "Проекты" : "Projects"}
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_DOCK}
                    href="/cv"
                    className={`rounded-full border px-3.5 py-1.5 backdrop-blur-sm transition-colors duration-200 ${
                      dark
                        ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                        : "border-black/15 bg-white/60 text-slate-800 hover:bg-white/85"
                    }`}
                  >
                    CV
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_DOCK}
                    href="/order"
                    onClick={(e) => {
                      e.preventDefault();
                      open("order");
                    }}
                    className={`rounded-full border px-3.5 py-1.5 backdrop-blur-sm transition-colors duration-200 ${
                      dark
                        ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                        : "border-black/15 bg-white/60 text-slate-800 hover:bg-white/85"
                    }`}
                  >
                    {lang === "uz" ? "Buyurtma" : lang === "ru" ? "Заказать" : "Order"}
                  </motion.a>
                </nav>
              </section>
              <p
                className={`pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap text-[12.5px] ${
                  dark ? "text-white/40" : "text-slate-600/75"
                }`}
              >
                {ui.hint[lang]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* dock */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: EASE_MAC }}
          className="absolute bottom-3 left-1/2 z-[900] -translate-x-1/2"
        >
          <div
            className={`flex items-end gap-1.5 rounded-2xl border px-2.5 py-2 backdrop-blur-sm transition-colors duration-300 ${
              dark ? "border-white/15 bg-white/10" : "border-black/10 bg-white/55"
            }`}
          >
            {DESKTOP_ICONS.map((id) => {
              const w = windows.find((x) => x.id === id);
              return (
                <motion.button
                  key={id}
                  onClick={() => open(id)}
                  title={titleFor(id, lang)}
                  whileHover={{ y: -8, scale: 1.14 }}
                  whileTap={{ scale: 0.9, y: -2 }}
                  transition={SPRING_DOCK}
                  className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-200 ${
                    dark ? "hover:bg-white/10" : "hover:bg-black/5"
                  }`}
                >
                  <AppIcon id={id} className="h-8 w-8" />
                  <AnimatePresence>
                    {w && (
                      <motion.span
                        key="dot"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute -bottom-1 h-1 w-1 rounded-full ${
                          w.min ? (dark ? "bg-white/35" : "bg-slate-400") : dark ? "bg-white/85" : "bg-slate-700"
                        }`}
                      />
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
