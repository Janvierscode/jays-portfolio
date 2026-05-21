"use client";

import { useEffect } from "react";

export function useEventListener<K extends keyof WindowEventMap>(
  event: K,
  listener: (event: WindowEventMap[K]) => void,
  options?: AddEventListenerOptions
) {
  useEffect(() => {
    window.addEventListener(event, listener, options);
    return () => window.removeEventListener(event, listener, options);
  }, [event, listener, options]);
}

