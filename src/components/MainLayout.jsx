import { useCallback, useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const MainLayout = ({ children }) => {
  const [activeSection, setActiveSection] = useState("home");
  const scrollContainerRef = useRef(null);

  const animationRef = useRef(null);

  // Satu-satunya fungsi yang menggerakkan halaman
  const scrollToIndex = useCallback((index) => {
    const container = scrollContainerRef.current;
    const sections = container.querySelectorAll("main section[id]");
    const target = sections[Math.min(Math.max(index, 0), sections.length - 1)];
    const to = target.offsetTop;
    if (Math.abs(to - container.scrollTop) < 1) return;

    animationRef.current?.stop();
    animationRef.current = animate(container.scrollTop, to, {
      duration: 0.7,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (value) => (container.scrollTop = value),
      onComplete: () => (animationRef.current = null),
    });
  }, []);

  const navigateToSection = useCallback(
    (href) => {
      const sections = [...scrollContainerRef.current.querySelectorAll("main section[id]")];
      const index = sections.findIndex((section) => section.id === href.slice(1));
      if (index < 0) return false;

      window.history.pushState(null, "", href);
      scrollToIndex(index);
      return true;
    },
    [scrollToIndex],
  );

  useEffect(() => {
    const container = scrollContainerRef.current;
    let start = null;
    let lastWheel = 0;

    const inOverlay = (target) => target.closest?.('[role="dialog"], [role="presentation"]');
    const current = () => Math.round(container.scrollTop / container.clientHeight);
    const step = (direction) => {
      if (!animationRef.current) scrollToIndex(current() + direction);
    };

    const onTouchStart = (event) => {
      const single = event.touches.length === 1 && !inOverlay(event.target);
      start = single ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
    };
    const onTouchEnd = (event) => {
      if (!start) return;
      const dx = start.x - event.changedTouches[0].clientX;
      const dy = start.y - event.changedTouches[0].clientY;
      start = null;
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) step(Math.sign(dy));
    };
    const onWheel = (event) => {
      if (inOverlay(event.target) || event.ctrlKey) return;
      const gap = event.timeStamp - lastWheel;
      lastWheel = event.timeStamp;
      if (gap > 200 && Math.abs(event.deltaY) > 4) step(Math.sign(event.deltaY));
    };
    const onKeyDown = (event) => {
      if (document.querySelector('[role="dialog"]')) return;
      const direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[event.key];
      if (!direction) return;
      event.preventDefault();
      step(direction);
    };
    // Link "#..." di dalam halaman (mis. Contact Me, Sidebar)
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented) return;
      if (navigateToSection(link.getAttribute("href"))) event.preventDefault();
    };

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchend", onTouchEnd, { passive: true });
    container.addEventListener("wheel", onWheel, { passive: true });
    container.addEventListener("click", onClick);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKeyDown);
      animationRef.current?.stop();
      animationRef.current = null;
    };
  }, [navigateToSection, scrollToIndex]);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const sections = scrollContainer?.querySelectorAll("main section[id]");

    if (!scrollContainer || !sections?.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6);

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { root: scrollContainer, threshold: 0.6 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={scrollContainerRef} className="relative h-dvh touch-pinch-zoom overflow-hidden bg-slate-50 text-slate-800">
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />
      <Sidebar activeSection={activeSection} />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
