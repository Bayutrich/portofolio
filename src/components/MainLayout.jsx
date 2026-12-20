import { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const MainLayout = ({ children }) => {
  const [activeSection, setActiveSection] = useState("home");
  const scrollContainerRef = useRef(null);

  const navigateToSection = (href) => {
    const section = document.getElementById(href.slice(1));
    const scrollContainer = scrollContainerRef.current;

    if (!section || !scrollContainer) return false;

    window.history.pushState(null, "", href);
    const top = section.getBoundingClientRect().top - scrollContainer.getBoundingClientRect().top + scrollContainer.scrollTop;
    scrollContainer.scrollTo({ top, behavior: "smooth" });
    return true;
  };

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
    <div ref={scrollContainerRef} className="scrollbar-none h-dvh snap-y snap-mandatory overflow-x-hidden overflow-y-auto scroll-smooth bg-stone-100 text-slate-900">
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />
      <Sidebar activeSection={activeSection} />
      <main>{children}</main>
    </div>
  );
};

export default MainLayout;
