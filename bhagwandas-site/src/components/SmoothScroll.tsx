"use client";

import { useEffect, type PropsWithChildren } from "react";
import type Lenis from "lenis";

export default function SmoothScroll({ children }: PropsWithChildren) {
  useEffect(() => {
    const root = document.documentElement;
    const supportsScrollEnd = Reflect.has(window, "onscrollend");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smoothPreference = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let lenis: Lenis | null = null;
    let scrollingVersion = 0;
    let disposed = false;
    let menuOpen = false;
    let navigationId = 0;
    let navigating = false;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let stopWatchingScroll: (() => void) | undefined;
    let finishActiveNavigation: (() => void) | undefined;
    let restoreTargetFocus: (() => void) | undefined;
    const pendingWaits = new Set<() => void>();

    const updateScrolling = async () => {
      const version = ++scrollingVersion;
      lenis?.destroy();
      lenis = null;

      if (smoothPreference.matches) {
        const { default: LenisRuntime } = await import("lenis");
        if (disposed || version !== scrollingVersion || !smoothPreference.matches) return;
        lenis = new LenisRuntime({
          autoRaf: true,
          anchors: false,
          duration: 0.9,
          smoothWheel: true,
        });
        if (menuOpen) lenis.stop();
      }
    };

    const waitForEvent = (target: EventTarget, name: string, timeout: number) => new Promise<void>((resolve) => {
      const finish = () => {
        clearTimeout(timer);
        target.removeEventListener(name, finish);
        pendingWaits.delete(finish);
        resolve();
      };
      const timer = setTimeout(finish, timeout);
      pendingWaits.add(finish);
      target.addEventListener(name, finish, { once: true });
    });

    const nextFrame = () => new Promise<void>((resolve) => {
      const finish = () => {
        cancelAnimationFrame(frame);
        pendingWaits.delete(finish);
        resolve();
      };
      const frame = requestAnimationFrame(finish);
      pendingWaits.add(finish);
    });

    const waitForFonts = new Promise<void>((resolve) => {
      const finish = () => {
        clearTimeout(timer);
        pendingWaits.delete(finish);
        resolve();
      };
      const timer = setTimeout(finish, 2000);
      pendingWaits.add(finish);
      void document.fonts.ready.then(finish, finish);
    });
    const waitForLoad = document.readyState === "complete" ? Promise.resolve() : waitForEvent(window, "load", 2000);
    // Only the server-rendered homepage has an intro to finish.
    const waitForIntro = !document.getElementById("home") || root.classList.contains("intro-complete")
      ? Promise.resolve()
      : waitForEvent(window, "experience:intro-complete", 2200);
    const initialLayout = Promise.all([waitForFonts, waitForLoad, waitForIntro]);

    const waitForMenuUnlock = () => {
      if (!menuOpen) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const finish = () => {
          window.removeEventListener("experience:menu-change", handleChange);
          pendingWaits.delete(finish);
          resolve();
        };
        const handleChange = () => { if (!menuOpen) finish(); };
        pendingWaits.add(finish);
        window.addEventListener("experience:menu-change", handleChange);
      });
    };

    const targetForHash = (hash: string) => {
      if (!hash.startsWith("#") || hash.length < 2) return null;
      try {
        return document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return null;
      }
    };

    const destinationTop = (target: HTMLElement) => {
      const padding = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const maximum = Math.max(0, root.scrollHeight - window.innerHeight);
      return Math.min(maximum, Math.max(0, target.getBoundingClientRect().top + window.scrollY - padding - margin));
    };

    const focusTarget = (target: HTMLElement) => {
      restoreTargetFocus?.();
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        const restore = () => {
          target.removeAttribute("tabindex");
          target.removeEventListener("blur", restore);
          if (restoreTargetFocus === restore) restoreTargetFocus = undefined;
        };
        restoreTargetFocus = restore;
        target.addEventListener("blur", restore, { once: true });
      }
      target.focus({ preventScroll: true });
    };

    const cancelNavigation = () => {
      if (!navigating) return;
      navigationId += 1;
      navigating = false;
      clearTimeout(settleTimer);
      stopWatchingScroll?.();
      stopWatchingScroll = undefined;
      finishActiveNavigation = undefined;
      if (lenis) lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      else window.scrollTo({ top: window.scrollY, behavior: "instant" });
    };

    const navigate = async (hash: string, { history = true, initial = false } = {}) => {
      const target = targetForHash(hash);
      if (!target || disposed) return;
      cancelNavigation();
      const id = ++navigationId;
      navigating = true;
      if (history && window.location.hash !== hash) window.history.pushState(window.history.state, "", hash);
      window.dispatchEvent(new CustomEvent("experience:navigation-start", { detail: { hash, initial } }));

      // Back/Forward can change the fragment while the modal still owns scrolling.
      await Promise.all([initialLayout, waitForMenuUnlock()]);
      if (disposed || id !== navigationId) return;
      await nextFrame();
      if (disposed || id !== navigationId) return;
      // Refresh once after the dialog unlock and cinematic layout have settled.
      const layoutReady = waitForEvent(window, "experience:layout-ready", 180);
      window.dispatchEvent(new Event("experience:refresh"));
      await layoutReady;
      await nextFrame();
      if (disposed || id !== navigationId) return;

      focusTarget(target);
      lenis?.resize();
      const complete = () => {
        if (disposed || id !== navigationId || !navigating) return;
        clearTimeout(settleTimer);
        stopWatchingScroll?.();
        stopWatchingScroll = undefined;
        // One final correction covers a late browser fragment jump or layout refresh.
        const finalTop = destinationTop(target);
        if (Math.abs(window.scrollY - finalTop) > 3) {
          if (lenis) lenis.scrollTo(finalTop, { immediate: true, force: true });
          else window.scrollTo({ top: finalTop, behavior: "instant" });
        }
        navigating = false;
        finishActiveNavigation = undefined;
      };
      finishActiveNavigation = () => {
        const finalTop = destinationTop(target);
        if (lenis) lenis.scrollTo(finalTop, { immediate: true, force: true });
        else window.scrollTo({ top: finalTop, behavior: "instant" });
        complete();
      };
      const top = destinationTop(target);
      const immediate = initial || reducedMotion.matches || hash === "#main-content" || Math.abs(window.scrollY - top) <= 3;
      if (lenis) {
        lenis.scrollTo(top, { immediate, force: true, onComplete: complete });
      } else {
        if (!immediate) {
          // A fixed timeout can correct the position before native smooth scrolling
          // finishes, after which the browser applies the remaining scroll distance.
          if (supportsScrollEnd) {
            window.addEventListener("scrollend", complete, { once: true });
            stopWatchingScroll = () => window.removeEventListener("scrollend", complete);
          } else {
            const scheduleCompletion = () => {
              clearTimeout(settleTimer);
              settleTimer = setTimeout(complete, 180);
            };
            window.addEventListener("scroll", scheduleCompletion, { passive: true });
            stopWatchingScroll = () => window.removeEventListener("scroll", scheduleCompletion);
          }
        }
        window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
      }
      if (immediate) complete();
    };

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname || destination.search !== window.location.search || !targetForHash(destination.hash)) return;
      event.preventDefault();
      void navigate(destination.hash);
    };
    const handleNavigation = (event: Event) => {
      const hash = (event as CustomEvent<{ hash?: unknown }>).detail?.hash;
      if (typeof hash === "string") void navigate(hash);
    };
    const handleHashChange = () => { void navigate(window.location.hash || "#home", { history: false, initial: true }); };
    const handleMenuChange = (event: Event) => {
      menuOpen = Boolean((event as CustomEvent<{ open?: boolean }>).detail?.open);
      if (menuOpen) { cancelNavigation(); lenis?.stop(); }
      else lenis?.start();
    };
    const handleMotionChange = () => {
      if (reducedMotion.matches) finishActiveNavigation?.();
    };
    const cancelForScrollKey = (event: KeyboardEvent) => {
      if (event.target instanceof Element && event.target.closest("input,textarea,select,[contenteditable=true]")) return;
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) cancelNavigation();
    };

    void updateScrolling();
    smoothPreference.addEventListener("change", updateScrolling);
    reducedMotion.addEventListener("change", handleMotionChange);
    document.addEventListener("click", handleClick);
    window.addEventListener("experience:navigate", handleNavigation);
    window.addEventListener("experience:menu-change", handleMenuChange);
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("wheel", cancelNavigation, { passive: true });
    window.addEventListener("touchstart", cancelNavigation, { passive: true });
    window.addEventListener("pointerdown", cancelNavigation, { passive: true });
    window.addEventListener("keydown", cancelForScrollKey);
    if (window.location.hash) void navigate(window.location.hash, { history: false, initial: true });

    return () => {
      disposed = true;
      navigationId += 1;
      clearTimeout(settleTimer);
      stopWatchingScroll?.();
      stopWatchingScroll = undefined;
      finishActiveNavigation = undefined;
      pendingWaits.forEach((finish) => finish());
      restoreTargetFocus?.();
      smoothPreference.removeEventListener("change", updateScrolling);
      reducedMotion.removeEventListener("change", handleMotionChange);
      document.removeEventListener("click", handleClick);
      window.removeEventListener("experience:navigate", handleNavigation);
      window.removeEventListener("experience:menu-change", handleMenuChange);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("wheel", cancelNavigation);
      window.removeEventListener("touchstart", cancelNavigation);
      window.removeEventListener("pointerdown", cancelNavigation);
      window.removeEventListener("keydown", cancelForScrollKey);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
