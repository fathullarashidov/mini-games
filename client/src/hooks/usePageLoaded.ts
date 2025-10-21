import { useEffect, useState } from "react";

export const usePageLoaded = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      setIsLoaded(true);
    };

    if (document.readyState === "complete") {
      const timer = setTimeout(() => {
        handleLoad();
      }, 300);
      return () => clearTimeout(timer);
    }

    window.addEventListener("load", handleLoad);

    const backupTimer = setTimeout(() => {
      handleLoad();
    }, 3000);

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(backupTimer);
    };
  }, []);

  return isLoaded;
};
