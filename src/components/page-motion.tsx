import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Progressive enhancement: content is always fully readable before hydration,
// with one subtle entrance when an element comes into view.
export function PageMotion() {
  const route = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (route.startsWith("/admin") || route === "/auth" || route === "/reset-password") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.IntersectionObserver
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("motion-entered");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    const observe = () => {
      document
        .querySelectorAll(
          "main .section-heading, main .feature-image, main .research-card, main .body-card, main .info-card, main .article-card, main .affiliated-card, main .publication-card, main .collaboration-spotlight-grid article",
        )
        .forEach((element) => {
          if (!element.classList.contains("motion-entered")) observer.observe(element);
        });
    };
    observe();
    // New query results can arrive after the route has rendered.
    const root = document.querySelector("main");
    const mutations = new MutationObserver(observe);
    if (root) mutations.observe(root, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [route]);
  return null;
}
