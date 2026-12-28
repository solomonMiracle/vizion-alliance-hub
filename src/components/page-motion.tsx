import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Move only a few photographic surfaces. Text and controls never wait for an
// animation or lose their layout position; reduced-motion keeps everything still.
export function PageMotion() {
  const route = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (route.startsWith("/admin") || route === "/auth" || route === "/reset-password") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("photo-in-view");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });
    const observe = () => {
      document.querySelectorAll("main .quiet-photo-frame, main .documentary-photo-frame, main .research-card-image, main .programme-photo, main .about-wide-figure, main .editorial-announcement img").forEach(element=>{
        if(seen.has(element))return;
        seen.add(element);
        observer.observe(element);
      });
    };
    observe();
    const root = document.querySelector("main");
    const mutations = new MutationObserver(observe);
    if (root) mutations.observe(root, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, [route]);
  return null;
}
