export const useHeaderOffsetFromStorage = () => {
  if (typeof window === "undefined") return 0;
  const stored = localStorage.getItem("telegram_header_offset");
  return stored ? parseInt(stored, 10) : 0;
};
