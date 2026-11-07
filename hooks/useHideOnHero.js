
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// true when the hero is NOT on screen (or the page has no hero)
export default function useHideOnHero(id = "hero") {
  const pathname = usePathname();
  const observerKey = `${pathname}:${id}`;

  const [visibility, setVisibility] = useState({
    key: null,
    visible: true,
  });

  // Default to visible until the current page's hero is observed.
  const visible =
    visibility.key === observerKey ? visibility.visible : true;

  useEffect(() => {
    const hero = document.getElementById(id);

    // No hero means the element should remain visible.
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisibility({
          key: observerKey,
          visible: !entry.isIntersecting,
        });
      },
      { threshold: 0 }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, [observerKey, id]);

  return visible;
}
