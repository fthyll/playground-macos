import React from "react";

const defaultEvents = ["mousedown", "touchstart"];

export function useClickOutside(
  ref: React.RefObject<HTMLElement | null>,
  onClickOutside: (event: Event) => void,
  excludeRefs: React.RefObject<HTMLElement | null>[] = [],
  events: string[] = defaultEvents
) {
  const savedCallback = useRef(onClickOutside);

  useEffect(() => {
    savedCallback.current = onClickOutside;
  }, [onClickOutside]);

  // callers pass a fresh array literal every render; keep the latest arrays in refs so the
  // document listeners stay installed instead of being torn down on each render
  const excludeRefsRef = useRef(excludeRefs);
  excludeRefsRef.current = excludeRefs;
  const eventsRef = useRef(events);
  eventsRef.current = events;
  const eventsKey = events.join(",");

  useEffect(() => {
    const handler = (event: Event) => {
      for (const excludeRef of excludeRefsRef.current) {
        const { current: excludeEl } = excludeRef;
        if (excludeEl && excludeEl.contains(event.target as Node)) return;
      }

      const { current: el } = ref;
      if (!el || el.contains(event.target as Node)) return;

      savedCallback.current(event);
    };

    for (const eventName of eventsRef.current) {
      document.addEventListener(eventName, handler);
    }

    return () => {
      for (const eventName of eventsRef.current) {
        document.removeEventListener(eventName, handler);
      }
    };
  }, [eventsKey, ref]);
}
