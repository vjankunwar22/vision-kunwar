import Lenis from "lenis";

let lenisInstance: Lenis | null = null;
let scrollLockCount = 0;

export function initLenis(): Lenis | null {
  if (typeof window === "undefined") return null;
  if (lenisInstance) return lenisInstance;

  window.scrollTo(0, 0);

  // Silky smooth luxury easing curve
  lenisInstance = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1.05,
    touchMultiplier: 1.8,
  });

  function raf(time: number) {
    lenisInstance?.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  return lenisInstance;
}

export function stopScroll() {
  if (typeof window === "undefined") return;
  scrollLockCount++;
  if (scrollLockCount === 1) {
    lenisInstance?.stop();
    document.body.style.overflow = "hidden";
  }
}

export function startScroll() {
  if (typeof window === "undefined") return;
  scrollLockCount = 0;
  document.body.style.removeProperty("overflow");
  document.documentElement.style.removeProperty("overflow");
  document.documentElement.style.removeProperty("height");
  document.documentElement.style.removeProperty("position");
  lenisInstance?.start();
}

export function scrollToId(
  id: string,
  options?: { offset?: number; duration?: number }
) {
  if (typeof window === "undefined") return;

  // Always force unlock scroll before navigating
  startScroll();

  const targetId = id.replace(/^#/, "");
  const el = document.getElementById(targetId);
  if (!el) {
    console.warn("Element not found for scrollToId:", targetId);
    return;
  }

  const offset = options?.offset ?? -40;
  const duration = options?.duration ?? 1.4;

  // Execute in next animation frame to ensure DOM is unlocked and layout is settled
  requestAnimationFrame(() => {
    if (lenisInstance) {
      lenisInstance.start();
      lenisInstance.scrollTo(el, {
        offset,
        duration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        immediate: false,
      });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
}
