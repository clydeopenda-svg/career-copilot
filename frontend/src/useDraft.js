import { useEffect, useState } from "react";

// Text that survives closing the tab. It stays in this browser only.
export function useDraft(key) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Private browsing can block storage. The app still works without it.
    }
  }, [key, value]);

  return [value, setValue];
}
