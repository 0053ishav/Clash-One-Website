import { useEffect } from "react";

export function ScrollProgress() {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const maxScroll = root.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        const hero = document.querySelector<HTMLElement>(".hero-section");
        const heroProgress = hero
          ? Math.min(1, Math.max(0, window.scrollY / Math.max(hero.offsetHeight, 1)))
          : 0;

        root.style.setProperty("--page-progress", String(progress));
        root.style.setProperty("--hero-progress", String(heroProgress));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true"><span /></div>;
}
