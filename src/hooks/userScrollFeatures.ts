 import { useState, useEffect, useRef } from 'react';

export const useScrollFeatures = (totalFeatures: number) => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const scrollCount = useRef(0);
  const isScrolling = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || isScrolling.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const scrollDirection = window.scrollY > lastScrollY.current ? 'down' : 'up';
      lastScrollY.current = window.scrollY;

      // Section is in viewport: keep sticky and cycle features
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        setIsSticky(true);

        if (scrollDirection === 'down' && activeFeature < totalFeatures - 1) {
          isScrolling.current = true;
          scrollCount.current++;

          if (scrollCount.current > 1) {
            setActiveFeature((prev) => Math.min(prev + 1, totalFeatures - 1));
            scrollCount.current = 0;
          }

          setTimeout(() => {
            isScrolling.current = false;
          }, 800);
        } else if (scrollDirection === 'up' && activeFeature > 0) {
          isScrolling.current = true;
          scrollCount.current++;

          if (scrollCount.current > 1) {
            setActiveFeature((prev) => Math.max(prev - 1, 0));
            scrollCount.current = 0;
          }

          setTimeout(() => {
            isScrolling.current = false;
          }, 800);
        }
        // No longer disabling sticky when at last/first feature!
      } else {
        // Section is out of viewport: remove sticky, reset scroll count
        setIsSticky(false);
        scrollCount.current = 0;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeFeature, totalFeatures]);

  return { activeFeature, setActiveFeature, isSticky, sectionRef };
};
