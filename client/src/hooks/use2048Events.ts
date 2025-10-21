import { useEffect } from "react";

export default function useEvent<K extends keyof WindowEventMap>(
  type: K,
  handler: (event: WindowEventMap[K]) => void,
  passive: boolean = false
) {
  useEffect(() => {
    const eventListener = (event: Event) => handler(event as WindowEventMap[K]);

    const options: AddEventListenerOptions = { passive };

    window.addEventListener(type, eventListener, options);

    return () => {
      window.removeEventListener(type, eventListener, options);
    };
  }, [type, handler, passive]);
}
