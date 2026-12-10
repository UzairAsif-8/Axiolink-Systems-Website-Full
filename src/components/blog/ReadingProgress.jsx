import { useEffect, useRef } from "react";

const ReadingProgress = () => {
  const progressBarRef = useRef(null);
  const progressContainerRef = useRef(null);

  useEffect(() => {
    let frameId = 0;

    const onScroll = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(100, (window.scrollY / scrollableHeight) * 100)
            : 0;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress / 100})`;
        }
        progressContainerRef.current?.setAttribute(
          "aria-valuenow",
          String(Math.round(progress))
        );
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={progressContainerRef}
      className="fixed top-0 left-0 right-0 z-50 h-1 bg-neutral-200/80"
      role="progressbar"
      aria-valuenow={0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    >
      <div
        ref={progressBarRef}
        className="h-full origin-left bg-gradient-to-r from-primary-500 to-navy-500"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
};

export default ReadingProgress;
