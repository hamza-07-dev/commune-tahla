import { useState, useEffect } from 'react';

/*
|--------------------------------------------------------------------------
| useDebounce
|--------------------------------------------------------------------------
| Delays updating a value until the user has stopped typing for `delay` ms.
| Prevents firing an API request on every single keystroke.
|
| Usage:
|   const debouncedSearch = useDebounce(searchInput, 400);
|
|   useEffect(() => {
|     // only fires 400ms after user stops typing
|     fetchData(debouncedSearch);
|   }, [debouncedSearch]);
*/

export default function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    /*
    | Cleanup: if value changes again before delay expires,
    | cancel the previous timer and restart.
    */
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}