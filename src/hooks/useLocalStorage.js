import { useCallback, useEffect, useState } from "react";

function readStorageValue(key, initialValue) {
  try {
    const savedValue = window.localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : initialValue;
  } catch (error) {
    return initialValue;
  }
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorageValue(key, initialValue));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
    }
  }, [key, value]);

  const updateValue = useCallback((nextValue) => {
    setValue(nextValue);
  }, []);

  return [value, updateValue];
}

export default useLocalStorage;
