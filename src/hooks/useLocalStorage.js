
import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);

      return item !== null
        ? JSON.parse(item)
        : initialValue;
    } catch (error) {
      console.error("Failed to read localStorage:", error);
      return initialValue;
    }
  });

  function setValue(value) {
    setStoredValue((previousValue) => {
      const nextValue =
        typeof value === "function"
          ? value(previousValue)
          : value;

      try {
        localStorage.setItem(key, JSON.stringify(nextValue));
      } catch (error) {
        console.error("Failed to save localStorage:", error);
      }

      return nextValue;
    });
  }

  return [storedValue, setValue];
}
