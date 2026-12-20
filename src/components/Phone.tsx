"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useOS, topWindow, type AppId } from "@/lib/os";
import { AppBody, titleFor } from "@/components/apps";
import { AppIcon } from "@/components/icons";
import { profile } from "@/content/data";
import { Clock, LangSwitch, ThemeSwitch } from "@/components/chrome";
import { getWallpaper, wallpapers } from "@/content/wallpapers";

const HOME_APPS: AppId[] = ["projects", "about", "comments", "order"];
const DOCK_APPS: AppId[] = ["about", "projects"];
const EASE_IOS = [0.32, 0.72, 0, 1] as const;

function HomeIcon({ id, index, onOpen }: { id: AppId; index: number; onOpen: () => void }) {
  const lang = useOS((s) => s.lang);
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.05 * index, ease: EASE_IOS }}
      whileTap={{ scale: 0.88 }}
      onClick={onOpen}
      className="flex flex-col items-center gap-1.5"
    >
      <span className="flex h-[62px] w-[62px] items-center justify-center rounded-[16px] border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm">
        <AppIcon id={id} className="h-9 w-9" />
      </span>
      <span className="max-w-[72px] truncate text-[11px] font-medium">{titleFor(id, lang)}</span>
    </motion.button>
  );
}

export default function Phone() {
  const windows = useOS((s) => s.windows);
  const open = useOS((s) => s.open);
  const closeAll = useOS((s) => s.closeAll);
  const lang = useOS((s) => s.lang);

  const wpId = useOS((s) => s.wallpaper);
  const setWallpaper = useOS((s) => s.setWallpaper);
  const wp = getWallpaper(wpId);
  const dark = wp.dark;
  const top = topWindow(windows);
  const useDarkText = useOS((s) => s.theme) !== "dark";

  return (
    <div
      className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${
        dark ? "bg-[#0f1115] text-white" : "bg-[#e8e5e0] text-slate-900"
      }`}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={wp.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{ background: wp.mobileCss }}
        />
      </AnimatePresence>

      {/* status bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE_IOS }}
        className="relative z-20 flex items-center justify-between px-6 pt-3 text-[13px] font-semibold"
      >
        <Clock light={dark} dark={!dark} />
        <div className="flex items-center gap-2">
          <select
            aria-label={lang === "uz" ? "Fon" : lang === "ru" ? "Обои" : "Wallpaper"}
            value={wp.id}
            onChange={(e) => setWallpaper(e.target.value)}
            className="max-w-[100px] rounded-md bg-black/25 px-1 py-1 text-[11px] text-white"
          >
            <option disabled value="">
              {lang === "uz" ? "Fon" : lang === "ru" ? "Обои" : "Wallpaper"}
            </option>
            {wallpapers.map((w) => (
              <option key={w.id} value={w.id} className="bg-slate-900">
                {w.name[lang]}
              </option>
            ))}
          </select>
          <ThemeSwitch />
          <LangSwitch dark={!dark} />
          <span className={`text-[11px] ${dark ? "text-white/70" : "text-slate-500"}`}>▮▮▮</span>
        </div>
      </motion.div>

      {/* home screen */}
      <motion.div
        animate={top ? { scale: 0.94, opacity: 0.65 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.32, ease: EASE_IOS }}
        className="relative z-10 flex h-[calc(100%-3rem)] flex-col px-6 pt-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_IOS }}
          className="mb-8 text-center"
        >
          <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${dark ? "text-white/55" : "text-slate-500"}`}>
            ShoxjahonOS
          </p>
          <h1 className="mt-0.5 text-[22px] font-semibold tracking-tight">{profile.name}</h1>
          <p className={`text-[13px] ${dark ? "text-white/65" : "text-slate-600"}`}>{profile.role[lang]}</p>
        </motion.div>

        <div className="grid grid-cols-4 gap-x-4 gap-y-6">
          {HOME_APPS.map((id, i) => (
            <HomeIcon key={id} id={id} index={i} onOpen={() => open(id)} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.12, ease: EASE_IOS }}
          className="mt-auto mb-6 flex justify-center"
        >
          <div className="flex gap-6 rounded-[24px] border border-white/20 bg-white/15 px-5 py-3 backdrop-blur-sm">
            {DOCK_APPS.map((id) => (
              <motion.button key={id} whileTap={{ scale: 0.88 }} onClick={() => open(id)}>
                <AppIcon id={id} className="h-9 w-9" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* full-screen app sheet with backdrop fade & smooth close animation */}
      <AnimatePresence>
        {top && (
          <motion.div
            key="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeAll}
            className="absolute inset-0 z-30 bg-black/35"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {top && (
          <motion.div
            key={top.id}
            initial={{ y: "100%", opacity: 0.85, scale: 0.98 }}
            animate={{
              y: 0,
              opacity: 1,
              scale: 1,
              transition: { type: "spring", stiffness: 350, damping: 34, mass: 0.9 },
            }}
            exit={{
              y: "100%",
              opacity: 0.65,
              scale: 0.97,
              transition: { duration: 0.26, ease: EASE_IOS },
            }}
            className="theme-surface absolute inset-0 z-40 flex flex-col rounded-t-[22px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <span className="text-[14px] font-semibold text-slate-800">{titleFor(top.id, lang)}</span>
              <div className="flex items-center gap-3">
                <ThemeSwitch onSurface />
                <LangSwitch dark={useDarkText} />
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={closeAll}
                  aria-label="close app"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
                >
                  ✕
                </motion.button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-5 pb-10 pt-5">
              <AppBody id={top.id} />
            </div>
            <div className="flex justify-center pb-2">
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={closeAll}
                className="h-1.5 w-32 rounded-full bg-slate-300"
                aria-label="home"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
